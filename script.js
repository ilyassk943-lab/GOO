const gridEl = document.getElementById("grid");
const blocksEl = document.getElementById("blocks");
const scoreEl = document.getElementById("score");
const statusEl = document.getElementById("status");

let grid = Array(100).fill(0);
let score = 0;

/* MUSIC */
let music = document.getElementById("music");
music.volume = 0.4;
music.play();

/* SHAPES */
function randomShape(){
  let shapes = [
    [1,1,1],
    [1,1,1,1],
    [1,1,0,1],
    [1,1,1,1,1],
    [1,1,0,0,1,1]
  ];
  return shapes[Math.floor(Math.random()*shapes.length)];
}

let blocks = [randomShape(),randomShape(),randomShape()];

/* DRAW GRID */
function drawGrid(){
  gridEl.innerHTML = "";

  grid.forEach((v,i)=>{
    let div = document.createElement("div");
    div.classList.add("cell");
    if(v) div.classList.add("filled");

    div.ondragover = e=>e.preventDefault();

    div.ondrop = ()=>place(blocks[dragIndex], i);

    gridEl.appendChild(div);
  });
}

/* DRAW BLOCKS */
let dragIndex = null;

function drawBlocks(){
  blocksEl.innerHTML = "";

  blocks.forEach((shape,i)=>{
    let b = document.createElement("div");
    b.classList.add("block");
    b.draggable = true;

    let size = Math.sqrt(shape.length);

    b.style.gridTemplateColumns = `repeat(${size},20px)`;

    shape.forEach(v=>{
      let d = document.createElement("div");
      d.classList.add("bcell");
      if(v) d.classList.add("active");
      b.appendChild(d);
    });

    b.ondragstart = ()=>dragIndex = i;

    blocksEl.appendChild(b);
  });
}

/* PLACE BLOCK */
function place(shape,index){

  if(!shape) return;

  let row = Math.floor(index/10);
  let col = index%10;

  let temp = [...grid];

  let size = Math.sqrt(shape.length);

  for(let i=0;i<shape.length;i++){
    let r = Math.floor(i/size);
    let c = i%size;

    let pos = (row+r)*10 + (col+c);

    if(shape[i]){
      if(pos>=100 || temp[pos]) return;
      temp[pos] = 1;
    }
  }

  grid = temp;

  score += 10;
  scoreEl.innerText = score;

  clearLines();

  blocks[dragIndex] = randomShape();

  drawBlocks();
  drawGrid();

  checkGameOver();
}

/* CLEAR LINES */
function clearLines(){
  for(let r=0;r<10;r++){
    let row = grid.slice(r*10,(r+1)*10);
    if(row.every(v=>v===1)){
      grid.splice(r*10,10);
      grid.unshift(...Array(10).fill(0));
      score += 100;
    }
  }

  for(let c=0;c<10;c++){
    let col = [];
    for(let r=0;r<10;r++) col.push(grid[r*10+c]);

    if(col.every(v=>v===1)){
      for(let r=0;r<10;r++) grid[r*10+c]=0;
      score += 100;
    }
  }
}

/* GAME OVER */
function checkGameOver(){
  let empty = grid.includes(0);
  if(!empty){
    statusEl.innerText = "GAME OVER 💀";
  }
}

/* INIT */
drawGrid();
drawBlocks();