const progress = document.querySelector('.progress');

const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

const iconsWrapper = document.querySelectorAll('.icons-wrapper');

let currStep = 1;

nextBtn.addEventListener("click", () => {
    if(currStep < iconsWrapper.length){
        currStep++;
    }
    handleUpdate();
})

prevBtn.addEventListener('click', () => {
    if(currStep > 1) currStep--;
    handleUpdate();
})

function handleUpdate(){
    iconsWrapper.forEach((item, index) => {
        if(index < currStep){
            item.classList.add('active');
        }else{
            item.classList.remove('active');
        }
    })

    progress.style.width = (currStep - 1) / (iconsWrapper.length - 1) * 100 + "%";

    if(currStep === 1) prevBtn.disabled = true;
    else if(iconsWrapper.length === currStep){
        nextBtn.disabled = true;
    }else{
        prevBtn.disabled = false;
        nextBtn.disabled = false;
    }

    progress.style.left = (currStep - 1) / (iconsWrapper.length - 1) * 50 + "%"
}
