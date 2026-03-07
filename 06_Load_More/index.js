const productContainer = document.querySelector('.product-container');
const loadBtn = document.querySelector('.load-button');

let getCurrentStep = 0;
let totalLoaded = 0;

async function fetchProduct() {
    try {
        const response = await fetch(`https://dummyjson.com/products?limit=10&skip=${getCurrentStep === 0 ? 0 : getCurrentStep * 10
            }`, {
            method: 'GET'
        })

        const result = await response.json();
        // console.log(result);
        const products = result.products;
        totalLoaded += products.length;

        if(totalLoaded >= 30){
            loadBtn.disabled = true;
        }
        // console.log(products);
        displayProduct(products);
    } catch (error) {
        console.log("Error Occurred", error);
    }
}

function displayProduct(products){
    productContainer.innerHTML += products.map((product) =>
         `<div class="product">
            <img src="${product.thumbnail}" alt="${product.id}">
            <h2>${product.title}</h2>
            <h3>${product.price}</h3>
            <p>${product.description}</p>
        </div>`
    ).join("");
}

loadBtn.addEventListener("click", () => {
    getCurrentStep += 1;
    fetchProduct();
})
fetchProduct();