const container = document.querySelector(".container");
const btn = document.querySelector(".gridButton");

container.addEventListener('mouseover', (e) => {
    let target = e.target;
    let rgbs = generateRgb();

    switch(target.className) {
        case 'grid':
            target.style.background = 'rgb(' + rgbs[0].toString() + ',' + 
            rgbs[1].toString() + ',' +  rgbs[2].toString() + ')';
            let current = parseFloat(window.getComputedStyle(target).opacity)
            if (current < 1) {
                target.style.opacity = current + 0.1;
                current += 0.1;
            }
            
            break;
    }
})

btn.addEventListener('click', (e) => {
    promptGrid();
})

function createGrid(num) {
    deleteGrid(container);
    let flexBasis = 100/num;
    flexBasisString = flexBasis.toString() + "%";

    for (let i = 1; i <= num; i++) {
        for (let i = 1; i <= num; i++) {
        const grid = document.createElement("div");
        grid.classList.add("grid");
        grid.style.flexBasis = flexBasisString;
        container.appendChild(grid);
        }
    }
}

function promptGrid() {
    let input = prompt("Input a number with a max of 100.");
    console.log(input);
    if (input > 0 && input <= 100) {
        createGrid(input)
    } else {
        alert("Bad! Input a valid number!");
    }
}

function generateRgb() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return [r, g, b];
}

function deleteGrid(parent) {
    while (parent.firstChild) {
        parent.removeChild(parent.firstChild);
    }
}

createGrid(16);