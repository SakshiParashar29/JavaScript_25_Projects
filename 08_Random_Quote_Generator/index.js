const refreshBtn = document.querySelector('.refresh-btn');
const quoteBox = document.querySelector('.quote-box');

const id = 0;
async function fetchQuote() {
    try {
        const response = await fetch(`https://dummyjson.com/quotes/${Math.floor(Math.random() * 100)}`, {
            method: "GET"
        })

        const quotes = await response.json();
        console.log(quotes);
        quoteBox.innerHTML = `
            <h2>${quotes.author}</h2>
            <p>${quotes.quote}</p>
        `

    } catch (error) {
        console.log("Error Occurred : ", error);
    }

}

fetchQuote();

refreshBtn.addEventListener("click", () => {
    fetchQuote();
})