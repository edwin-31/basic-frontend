/**
 * The grid container element.
 * @type {HTMLElement}
 */
const gridContainer = document.getElementById('grid-container');

/**
 * The draw button element.
 * @type {HTMLElement}
 */
const drawButton = document.getElementById('drawButton');

/**
 * The clear button element.
 * @type {HTMLElement}
 */
const clearButton = document.getElementById('clearButton');

/**
 * Creates the 9x9 grid and appends it to the grid container.
 */
const createGrid = () => {
    Array.from({ length: 81 }).forEach(() => {
        const cell = document.createElement('div');
        cell.classList.add('grid-cell');
        gridContainer.appendChild(cell);
    });
};

/**
 * Clears the grid by setting the background color default.
 */
const clearGrid = () => {
    const cells = document.querySelectorAll('.grid-cell');
    cells.forEach(cell => {
        cell.style.backgroundColor = '#212121';
    });
};

/**
 * Draws the initial "E" on the grid by coloring the necessary cells.
*/
const drawInitial = () => {
    const cells = document.querySelectorAll('.grid-cell');
    const eCoords = [
        [0, 1], [0, 1], [0, 2], [0, 3], [0, 4],
        [1, 1],
        [2, 1],
        [3, 1],
        [4, 1], [4, 1], [4, 2], [4, 3],
        [5, 1],
        [6, 1],
        [7, 1],
        [8, 1], [8, 1], [8, 2], [8, 3], [8, 4],
    ];

    eCoords.forEach(([row, col]) => {
        const index = row * 9 + col;
        if (cells[index]) {
            cells[index].style.backgroundColor = 'lightblue';
        }
    });
};


// Event Listeners
drawButton.addEventListener('click', drawInitial);
clearButton.addEventListener('click', clearGrid);

// Initial grid creation
createGrid();
