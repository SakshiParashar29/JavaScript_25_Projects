const imageContainer = document.querySelector('.image-container');
const getImgBtn = document.querySelector('.get-images');

let page = 1;
const limit = 5;

const fetchImages = async () => {
    const response = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=${limit}`);
    const result = await response.json();

    displayImages(result);
};

function displayImages(images) {
    images.forEach((img) => {
        const imgEle = document.createElement('img');
        imgEle.src = img.download_url;
        imgEle.alt = img.id;

        imageContainer.appendChild(imgEle);
    });
}

getImgBtn.addEventListener("click", () => {
    page++;
    fetchImages();
});

fetchImages();