// select the body and change background color as a test
const body = document.querySelector("body");
body.style.backgroundColor = "slategrey";

// select the container - sketchPad for adding the squares
const sketchPad = document.querySelector(".sketch-pad");

// set a variable for the number of squares
let numberOfSquaresPerSide = 16;

// function to draw the squares inside the sketchPad
function createGrid(numberOfSquares){
    numberOfSquares > 100 ? numberOfSquares = 100 : numberOfSquares;
    for(let i = 1; i <= numberOfSquares; i++) {
    const row = document.createElement("div");
    row.classList.add("row");
    for(let j = 1; j <= numberOfSquares; j++) {
        const square = document.createElement("div");
        square.classList.add("square");
        row.appendChild(square);
    }
    sketchPad.appendChild(row);
    }
}

createGrid(numberOfSquaresPerSide);

// set hover effect for grid squares to change color when mouse passes over
function drawOnGrid(color) {
    sketchPad.addEventListener("mouseout", (e) => {
        const item = e.target.closest(".square");
        if (item) {
            item.style.backgroundColor = color;
        }
    })
}

// function to empty the grid
function emptyGrid() {
    sketchPad.replaceChildren();
}

// select input element
const squareQty = document.querySelector("#squares");
// event listener for input change in value
squareQty.addEventListener("input", (e) => {
// assign input value to variable for number of squares
    numberOfSquaresPerSide = squareQty.valueAsNumber;
    emptyGrid();
    createGrid(numberOfSquaresPerSide)})

// function to get a random hex color
function getRandomHexColor() {
    const randomPair = () => Math.floor(Math.random() * 256).toString(16).padStart(2, '0');

    const r = randomPair(); // Red (00–ff)
    const g = randomPair(); // Green (00–ff)
    const b = randomPair(); // Blue (00–ff)

    return `#${r}${g}${b}`;
}

// select buttonsDiv
const buttonsDiv = document.querySelector(".buttons");

// change colors or erase when selecting appropiate buttons
buttonsDiv.addEventListener("click", (e)=> {
    const clicked = e.target.id;

    switch(clicked) {
        case 'gray':
            drawOnGrid('gray');
            break;
        case 'erase':
            drawOnGrid('#eee');
            break;
        case 'random':
            drawOnGrid(getRandomHexColor());

    }
        
})