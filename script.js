const body = document.querySelector("body");
body.style.backgroundColor = "slategrey";

const sketchPad = document.querySelector(".sketch-pad");

const numberOfSquaresPerSide = 16;

for(let i = 1; i <= numberOfSquaresPerSide; i++) {
    const row = document.createElement("div");
    row.classList.add("row");
    for(let j = 1; j <= numberOfSquaresPerSide; j++) {
        const square = document.createElement("div");
        square.classList.add("square");
        row.appendChild(square);
    }
    sketchPad.appendChild(row);
}