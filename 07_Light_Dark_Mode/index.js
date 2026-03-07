const toggleBtn = document.querySelector('.change-theme');
const body = document.querySelector('.main-container');

toggleBtn.addEventListener('click', () => {
    if(body.classList.contains('light'))
       body.classList.remove('light');  
    else{
        body.classList.add('light');  
    }
})