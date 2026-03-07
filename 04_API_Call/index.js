const postContainer = document.querySelector('.post-container');

// fetch using xhr which xmlHTMLrequest
// fetch Method using promises
// async await Method

function fetchXHR() {
    const xhr = new XMLHttpRequest();

    xhr.open("GET", 'https://jsonplaceholder.typicode.com/posts');
    xhr.responseType = "json";

    xhr.send();

    xhr.onload = () => {
        if (xhr.status === 200) {
            displayResponse(xhr.response);
        } else {
            console.log("Error Occurred");
        }
    }
}

function displayResponse(posts) {
    postContainer.innerHTML = posts.map((postItem) =>
        `<div class = "post-item">
        <h3>${postItem.title}</h3>
        <p>${postItem.body}</p>
        </div>`
    ).join(" ");
}

function fetchMethod() {
    const fetchMethod = fetch('https://jsonplaceholder.typicode.com/posts', {
        method: "GET"
    })
        .then((response) => {
            return response.json();
        })
        .then((response) => displayResponse(response))
        .catch((e) => {
            console.log("Error occurred ", e);
        })
}

const FetchAsyncMethod = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');

    const result = await response.json();

    displayResponse(result);
    console.log(result);
}

function helperMethod(method, url) {
    const promise = new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open(method, url);

        xhr.responseType = 'json';

        xhr.send();

        xhr.onload = () => {
            if (xhr.status === 200) {
                resolve(xhr.response);
            } else {
               reject(xhr.response);
            }
        }
    })
    return promise;
}

async function fetchXHRandAsyncMethod() {
    const response = await helperMethod("GET", "https://jsonplaceholder.typicode.com/posts");

    displayResponse(response);
}


// fetchXHR();
// fetchMethod();
// FetchAsyncMethod();
fetchXHRandAsyncMethod();