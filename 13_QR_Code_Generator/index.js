const generateQRBtn = document.querySelector('.generate-btn');

const qrBox = document.querySelector('.QR-Box');

let text = document.querySelector('#qr-text');
let previousTextValue = text.value;

async function createQR() {
    if(text.value === '') {
        qrBox.innerHTML = '<p> Enter the text first </p>'
        return;
    }

    if(text.value === previousTextValue){
        qrBox.innerHTML = '<p> Enter the new text </p>'
        return;
    }
    
    previousTextValue = text.value;

    const qrURL = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${text.value}`;

    qrBox.innerHTML = `<img src="${qrURL}" alt="qrCode">`

}

generateQRBtn.addEventListener('click', () => {
    createQR();
})