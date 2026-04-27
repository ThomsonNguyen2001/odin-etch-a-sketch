const container = document.querySelector(".container");

createGrid(16);

container.addEventListener('mouseover', (e) => {
    let target = e.target;

    switch(target.className) {
        case 'grid':
            target.style.background = "black";
            break;
    }
})

function createGrid(num) {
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