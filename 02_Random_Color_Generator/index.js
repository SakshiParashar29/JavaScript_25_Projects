const hexbtn = document.querySelector('.hexbtn');
let hexvalue = document.querySelector('.hex-color-value');

const rgbBtn = document.querySelector('.rgbBtn');
const red = document.querySelector('#red');
const green = document.querySelector('#green');
const blue = document.querySelector('#blue');
const rgbValue = document.querySelector(".rgb-color-value");

const leftBox = document.querySelector('.left-box');
const rightBox = document.querySelector('.right-box');

// change hex color
hexbtn.addEventListener('click', () => {
    const hexchar = '0123456789ABCDEF';
    let hexval = '';
    
    for(let i = 0; i < 6; i++){
        const idx = Math.floor(Math.random() * hexchar.length);
        hexval += hexchar[idx];
    }
    const color = "#" + hexval;
    hexvalue.textContent = color;
    leftBox.style.backgroundColor = color;
})

// change RGB color

rgbBtn.addEventListener('click', () => {
    const color = `rgb(${red.value}, ${green.value}, ${blue.value})`;
    rightBox.style.backgroundColor = color;
    rgbValue.textContent = color;
})