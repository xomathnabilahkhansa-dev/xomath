let board=[];
let questions=[];
let turn="X";
let timer=15;
let interval=null;


const boardEl=document.getElementById("board");
const statusEl=document.getElementById("status");
const timerEl=document.getElementById("timer");
const lineEl=document.getElementById("line");


// START
function startGame(level){
  questions=generateQuestions(level);
  board=Array(9).fill("");
  turn="X";


  show(2);
  renderBoard();
  startTurn();
}


// TIMER
function startTurn(){
  clearInterval(interval);
  timer=15;
  updateUI();


  interval=setInterval(()=>{
    timer--;
    updateUI();


    if(timer<=0){
      switchTurn();
    }
  },1000);
}


// SWITCH
function switchTurn(){
  clearInterval(interval);
  turn = turn==="X" ? "O" : "X";
  startTurn();
}


// UI
function updateUI(){
  statusEl.innerText="Giliran: "+turn;
  timerEl.innerText="Waktu: "+timer+" detik";
}


// RENDER
function renderBoard(){
  boardEl.innerHTML="";


  board.forEach((v,i)=>{
    const d=document.createElement("div");
    d.className="cell";


    if(v){
      d.innerHTML=v;
      d.classList.add(v==="X" ? "x" : "o");
    }else{
      d.innerHTML=`<div class="q">${questions[i].q}</div>`;
    }


    d.onclick=()=>clickCell(i);
    boardEl.appendChild(d);
  });
}


// CLICK
function clickCell(i){


  if(board[i]) return;


  let ans=prompt(questions[i].q);


  if(Number(ans)!==questions[i].a){
    alert("Salah!");
    switchTurn();
    return;
  }


  board[i]=turn;


  const winLine = checkWin();


  renderBoard();


  if(winLine){
    drawLine(winLine);
    setTimeout(()=>alert("Pemenang: "+turn),200);
    clearInterval(interval);
    return;
  }


  switchTurn();
}


// WIN CHECK
function checkWin(){
  const w=[
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];


  for(let c of w){
    if(c.every(i=>board[i]===turn)){
      return c;
    }
  }
  return null;
}


// DRAW LINE
function drawLine(combo){


  const positions=[
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];


  const index = positions.findIndex(p=>p.toString()===combo.toString());


  const lineStyles=[
    {top:"16%", left:"0%", width:"100%", rotate:"0deg"},
    {top:"50%", left:"0%", width:"100%", rotate:"0deg"},
    {top:"84%", left:"0%", width:"100%", rotate:"0deg"},
    {top:"0%", left:"16%", width:"6px", height:"100%", rotate:"0deg"},
    {top:"0%", left:"50%", width:"6px", height:"100%", rotate:"0deg"},
    {top:"0%", left:"84%", width:"6px", height:"100%", rotate:"0deg"},
    {top:"0%", left:"0%", width:"140%", rotate:"45deg"},
    {top:"0%", left:"0%", width:"140%", rotate:"-45deg"}
  ];


  const s=lineStyles[index];


  lineEl.style.display="block";
  lineEl.style.top=s.top;
  lineEl.style.left=s.left;
  lineEl.style.width=s.width || "100%";
  lineEl.style.height=s.height || "6px";
  lineEl.style.transform=`rotate(${s.rotate})`;
}


// QUESTIONS
function generateQuestions(level){
  let arr=[];


  for(let i=0;i<9;i++){


    if(level==="easy"){
      let a=rand(50,200),b=rand(20,100);
      arr.push({q:`${a}+${b}`,a:a+b});
    }


    if(level==="medium"){
      let a=rand(5,20),b=rand(2,10);
      arr.push({q:`${a}×${b}`,a:a*b});
    }


    if(level==="hard"){
      let a=rand(2,15);
      arr.push({q:`${a}²`,a:a*a});
    }


  }


  return arr;
}


function rand(min,max){
  return Math.floor(Math.random()*(max-min+1))+min;
}


// SCREEN
function show(n){
  document.querySelectorAll(".screen").forEach(s=>s.style.display="none");
  document.getElementById("screen"+n).style.display="block";
}