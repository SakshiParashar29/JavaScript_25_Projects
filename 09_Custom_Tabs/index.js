const tabs = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.content');

tabs.forEach((button) => {
    button.addEventListener("click", () => {

        const id = button.dataset.id;

        tabContents.forEach((content) => {
            content.classList.remove('active');
        });

        tabs.forEach((tab) => {
            tab.classList.remove('active');
            if(tab.dataset.id === id){
                tab.classList.add('active');
            }
        })

        const element = document.getElementById(id);
        element.classList.add('active');

    });
});