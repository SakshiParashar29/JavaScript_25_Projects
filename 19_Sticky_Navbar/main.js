const navbar = document.querySelector('.navbar');
const navtop = navbar.offsetTop;

window.addEventListener("scroll", () => {
     if(navtop <= window.scrollY){
        navbar.classList.add('fix-navbar');
     }else{
        navbar.classList.remove('fix-navbar');
     }
})