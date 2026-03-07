const boxes = document.querySelectorAll('.box');
const message = document.querySelector('.message');
const restart = document.querySelector('.restart');

const players = ['O', 'X'];

let currentPlayer = players[0];

const result = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]
]

for (let i = 0; i < boxes.length; i++) {
    boxes[i].addEventListener("click", () => {
        if (boxes[i].textContent !== '') return;

        boxes[i].textContent = currentPlayer;

        if (checkWinner(currentPlayer)) {
            message.textContent = `Game Over. ${currentPlayer}'s Won the game! Please restart again!!`
            boxes.forEach(box => box.style.pointerEvents = 'none');
            return;
        }

        if (Array.from(boxes).every(box => box.textContent !== '')) {
            message.textContent = "It's a draw! \n Restart the game!";
            return;
        }


        currentPlayer = currentPlayer === players[0] ? players[1] : players[0];

        if (currentPlayer === players[0]) {
            message.textContent = "O\'s Turn"
        } else {
            message.textContent = "X\'s Turn";
        }
    })
}

function checkWinner(currentPlayer) {
    for (let i = 0; i < result.length; i++) {
        const [a, b, c] = result[i];
        if (boxes[a].textContent === currentPlayer && boxes[b].textContent === currentPlayer && boxes[c].textContent === currentPlayer) {
            return true;
        }
    }
    return false;
}
restart.addEventListener("click", () => {
    boxes.forEach((box) => {
        box.innerHTML = '';
        box.style.pointerEvents = 'auto';
        currentPlayer = players[0];
    })
    message.innerHTML = 'O\'s Turn'
}) 