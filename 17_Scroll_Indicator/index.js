const contentContainer = document.querySelector('.content-container');
const progress = document.querySelector('.progress');

const size = 20;

const fetchContent = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: "GET",
    })

    const result = await response.json();

    createContent(result);
}

function createContent(result) {
    for (let i = 0; i < size; i++) {
        const title = document.createElement('h2');
        title.innerText = result[i].title;

        const content = document.createElement('p');
        content.textContent = result[i].body;

        const itemEle = document.createElement('div');
        itemEle.appendChild(title);
        itemEle.appendChild(content);
        itemEle.classList.add('items-wrapper');

        contentContainer.appendChild(itemEle);
    }
}


window.addEventListener("scroll", () => {
    const scrolltop = document.documentElement.scrollTop;
    const scrollheight = document.documentElement.scrollHeight;
    const clientheight = document.documentElement.clientHeight;

    const scrollPercent = scrolltop / (scrollheight - clientheight) * 100;

    progress.style.width = scrollPercent + "%";
});


fetchContent();