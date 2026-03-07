let stars = document.querySelectorAll('.star');
let ratingvalue = document.querySelector('.rating-value');


let count = 0;
stars.forEach((star, index) => {
    star.addEventListener('mouseenter', () => handleHover(index));
    star.addEventListener('click', () => handleClick(index));
    star.addEventListener('mouseleave', () => handleLeaving(index));
})


const handleHover = (index) => {
    stars.forEach((star, idx) => {
        if(idx <= index){
           star.textContent = "\u2605";
           star.style.color = "yellow";
        }else{
            star.textContent = "\u2605";
            star.style.color = "black";
        }
    })
}

const handleClick = (index) => {
    count = 0;
    stars.forEach((star, idx) => {
        if(idx <= index){
            count++;
        }
    })
    ratingvalue.textContent = count;
}

const handleLeaving = (index) => {
    stars.forEach((star, idx) => {
        if(idx < count){
            star.textContent = "\u2605";
            star.style.color = "yellow";
        }else{
            star.textContent = "\u2605";
            star.style.color = "black";
        }
    })
}


