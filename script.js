// select the body and change background color as a test
const body = document.querySelector("body");
body.style.backgroundColor = "slategrey";

// select the container - sketchPad for adding the squares
const sketchPad = document.querySelector(".sketch-pad");

// set a variable for the squares
const numberOfSquaresPerSide = 16;

// draw the squares inside the sketchPad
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

// set hover effect for grid squares to change color when mouse passes over
sketchPad.addEventListener("mouseout", (e) => {
    const item = e.target.closest(".square");
    if (item) {
        item.style.backgroundColor = "grey";
    }
})
