const categories = ['ALl', 'Men', 'Women', 'Kids'];

const content =  [
    {
       id: 'Men',
       label: 'Men Shirt 1',
    },
    {
       id: 'Men',
       label: 'Men Shirt 2',
    },
    {
       id: 'Men',
       label: 'Men Shirt 3',
    },
    {
       id: 'Men',
       label: 'Men Shirt 4',
    },
    {
       id: 'Men',
       label: 'Men Shirt 5',
    },
    {
       id: 'Women',
       label: 'Women Shirt 1',
    },
    {
       id: 'Women',
       label: 'Women Shirt 2',
    },
    {
       id: 'Women',
       label: 'Women Shirt 3',
    },
    {
       id: 'Women',
       label: 'Women Shirt 4',
    },
    {
       id: 'Women',
       label: 'Women Shirt 5',
    },
    {
       id: 'Kids',
       label: 'Kids Shirt 1',
    },
    {
       id: 'Kids',
       label: 'Kids Shirt 2',
    },
    {
       id: 'Kids',
       label: 'Kids Shirt 3',
    },
    {
       id: 'Kids',
       label: 'Kids Shirt 4',
    },
    {
       id: 'Kids',
       label: 'Kids Shirt 5',
    },
]

const filterButtons = document.querySelector('.filter-category');
const contentWrapper = document.querySelector('.content-wrapper');

function createCategory(){
    categories.forEach((category) => {
        const buttonEle = document.createElement('button');
        buttonEle.classList.add('filter-btn');
        buttonEle.setAttribute('data-filter', category);
        buttonEle.innerText = category;
        
        filterButtons.appendChild(buttonEle);
    })
}

function createContent(){
    content.forEach((item) => {
        const singleContent = document.createElement('div');
        singleContent.textContent = item.label;
        singleContent.classList.add('card', item.id);

        contentWrapper.appendChild(singleContent);
    })
}

createCategory();
createContent();

const allfilterBtn = document.querySelectorAll('.filter-btn');
const allCards = document.querySelectorAll('.card');

function FilterByCategory(currCategory){
    allCards.forEach((card) => {
        const isShowAllCards = currCategory.toLowerCase() === 'all';

        const isItemFiltered = !card.classList.contains(currCategory);

        if(isItemFiltered && !isShowAllCards){
            card.classList.add('hide');
        }
        else{
            card.classList.remove('hide');
        }
    });
};

allfilterBtn.forEach((Filterbtn) => {
    Filterbtn.addEventListener("click", () => {
        const currCategory = Filterbtn.dataset.filter;

        FilterByCategory(currCategory);
    });
});