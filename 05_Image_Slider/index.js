let slider = document.querySelector('.slider');
const dotsContainer = document.querySelector('.dots-container');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');

let currIndex = 0;

async function fetchlistImages() {
    try {
        const response = await fetch('https://picsum.photos/v2/list?page=1&limit=5', {
            method: 'GET'
        });
        const result = await response.json();
        console.log(result.length);
        if (result && result.length > 0)
            displayImages(result);
    } catch (error) {
        console.log('Something occurred');
    }
}

function displayImages(images) {
    const len = images.length;

    slider.innerHTML = images.map((image) =>
        `
    <div class="slide">
       <img src = "${image.download_url}" alt=${image.id} height=500 width=800>
    </div>
    `
    ).join(" ");

    dotsContainer.innerHTML = images.map((image, idx) => `<span class="dot" data-slide="${idx}"></span>`).join("");

    next.addEventListener('click', () => {

        currIndex++;

        if (currIndex >= len) {
            currIndex = 0;
        }

        showSlide(currIndex);
    });

    prev.addEventListener("click", () => {

        currIndex--;

        if (currIndex < 0) {
            currIndex = len - 1;
        }

        showSlide(currIndex);
    });

    showSlide(currIndex);

    dotsContainer.addEventListener("click" , (e) => {
        if(e.target.classList.contains("dot")){
            currIndex = Number(e.target.dataset.slide);
            showSlide(currIndex);
        }
    });
}

function showSlide(currIndex) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');

    slides.forEach((slide, i) => {
        slide.style.transform = `translateX(${100 * (i - currIndex)}%)`;
    });
 
    dots.forEach((dot, i) => {
        if (i === currIndex)
            dot.classList.add('active');
        else
            dot.classList.remove('active');
    })
}
fetchlistImages();