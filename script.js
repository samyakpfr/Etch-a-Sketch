const submitBtn = document.querySelector(".submit");
const blackBtn = document.querySelector(".blackColorBtn");
const randomBtn = document.querySelector(".randomColorBtn");
const eraser = document.querySelector(".eraser");
const clear = document.querySelector(".clear");
const selection = document.querySelector("#gridSize");
const grid = document.querySelector(".grid");
const colors = [
  "skyblue",
  "tomato",
  "gold",
  "mediumseagreen",
  "orchid",
  "deepskyblue",
  "coral",
  "slateblue",
  "darkorange",
  "lightgreen"
];
let numOfCellsInRow;
createGrid(20);
let cells;
let pencilColor = "black";
clear.addEventListener("click",()=>{
    numOfCellsInRow = +selection.value;
    createGrid(numOfCellsInRow);
});
blackBtn.addEventListener("click", ()=>{
    pencilColor = "black";
});
randomBtn.addEventListener("click",()=>{
    let randomNum = Math.floor(Math.random() * colors.length);
    pencilColor = colors[randomNum];
});
eraser.addEventListener("click", ()=>{
    pencilColor = 'white';
});
function createGrid(numOfCellsInRow){
    grid.innerHTML = "";
    for(let i=0; i<(numOfCellsInRow * numOfCellsInRow); i++){
    const cell = document.createElement("div");
    cell.className = "cell";
    const cellHeight = 500 / numOfCellsInRow;
    cell.setAttribute("style", `height: ${cellHeight}px; width: ${cellHeight}px;`);
    grid.appendChild(cell);
    cell.addEventListener("mouseenter",(event)=>{
    if(draw){
        event.target.style.backgroundColor = pencilColor;
    }
});}}
grid.addEventListener("mousedown", (event)=> {
    event.preventDefault();
    draw = true;
});
grid.addEventListener("mouseup", ()=> draw = false);
grid.addEventListener("mouseleave", ()=> draw = false);

submitBtn.addEventListener('click', (event)=>{
    numOfCellsInRow = +selection.value;
    createGrid(numOfCellsInRow);
});

let draw = false;










