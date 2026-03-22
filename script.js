const container = document.getElementById("container");
const button = document.getElementById("resizeBtn");

function createGrid(size) {

    container.innerHTML = "";

    const squareSize = 960 / size;

    for (let i = 0; i < size * size; i++) {

        const square = document.createElement("div");

        square.classList.add("square");

        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        let opacity = 0;

        square.addEventListener("mouseover", () => {

            // random RGB color
            const r = Math.floor(Math.random() * 256);
            const g = Math.floor(Math.random() * 256);
            const b = Math.floor(Math.random() * 256);

            opacity += 0.1;
            if (opacity > 1) opacity = 1;

            square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
            square.style.opacity = opacity;
        });

        container.appendChild(square);
    }
}

button.addEventListener("click", () => {

    let size = prompt("Enter grid size (max 100)");

    size = Number(size);

    if (size > 0 && size <= 100) {
        createGrid(size);
    } else {
        alert("Invalid size! Enter number between 1-100");
    }
});

createGrid(16);