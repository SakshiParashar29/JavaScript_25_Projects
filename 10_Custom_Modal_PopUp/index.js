const modalBox = document.querySelector(".modal-box");
const openBtn = document.querySelector(".open-btn");
const closeBtn = document.querySelector('.close-btn');
const close = document.querySelector('.close');

openBtn.addEventListener("click", () => {
    modalBox.style.display = "block";
})

closeBtn.addEventListener("click", () => {
    modalBox.style.display = "none";
})

close.addEventListener("click", () => {
    modalBox.style.display = "none";
})

window.addEventListener("click", (event) => {
    if(event.target === modalBox){
        modalBox.style.display = "none";
    }
})