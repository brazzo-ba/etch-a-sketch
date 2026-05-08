let containerDiv = document.querySelector('.container');

function createGrid() {
    for (let i = 0; i < 256; i++) { 
        const gridSixteen = document.createElement('div');

        gridSixteen.classList.add("grid-sixteen");
        gridSixteen.style.width = '20px';
        gridSixteen.style.height = '20px';

        gridSixteen.addEventListener('mouseenter', () => {
            gridSixteen.style.backgroundColor = 'blue';
        });

        containerDiv.appendChild(gridSixteen);
    }
}

createGrid();
let body = document.body;
const btnPrompt = document.createElement('button');
btnPrompt.textContent = 'PRESS ME';
body.appendChild(btnPrompt);

function buttonClick() {
    btnPrompt.addEventListener('click', () => {

        document.body.innerHTML = '';

        let num = prompt('Enter grid square number lower than 100.');

        num = Number(num);

        const containerTwo = document.createElement('div');

        containerTwo.style.display = 'grid';
        containerTwo.style.gridTemplateColumns = `repeat(${num}, 1fr)`;
        containerTwo.style.width = '500px';
        containerTwo.style.height = '500px';

        document.body.appendChild(containerTwo);

        for (let i = 0; i < num * num; i++) {

            const gridTwo = document.createElement('div');

            gridTwo.classList.add("grid-sixteen");

            gridTwo.style.border = '1px solid #ccc';

            gridTwo.addEventListener('mouseenter', () => {
                gridTwo.style.backgroundColor = 'blue';
            });

            containerTwo.appendChild(gridTwo);
        }
    });
}

buttonClick();

