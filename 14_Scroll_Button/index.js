const namesContainer = document.querySelector('.names-container');

const limit = 30;

const scrollBtnBottom = document.querySelector('.bottomBtn');
const scrollBtnTop = document.querySelector('.topBtn')

async function fetchName(){
    const response = await fetch(`https://randomuser.me/api/?results=${limit}`, {
        method: 'GET'
    })

    const result = await response.json();

    for(let i = 0; i < limit; i++){
        const name = result.results[i].name.first;
        const textElement = document.createElement('p');

        textElement.textContent = name;
        namesContainer.appendChild(textElement);
    }
}


scrollBtnBottom.addEventListener('click', () => {
    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
    });
});

scrollBtnTop.addEventListener('click', () => {
    window.scrollTo({top: 0, behavior: "smooth"})
});


fetchName();

