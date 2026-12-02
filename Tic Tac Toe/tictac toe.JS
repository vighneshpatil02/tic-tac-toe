let Boxes = document.querySelectorAll(".box");
let restbtn = document.querySelector("#reset");
let champion = document.querySelector("#champion");
let greetings = document.querySelector("#greetings");
let hide = document.querySelector(".hide")
let newgame = document.querySelector(".New-game");

let turnO = true;
let count = 0;


let winpatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]

const again = () => {
    turnO = true;
    count = 0;
    enableboxes();
    hide.classList.add("hide");
};

Boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        
       if(turnO){
         box.innerText="O";
         turnO=false;
       }else{
        box.innerText="X";
         turnO=true;
       }

       box.disabled = true;
       count++;


      let iswinner =ChechkWinner();

       if(count ===9 && !iswinner){
        gameDraw();
       }
    });
});

const disableboxes = () => { 
    Boxes.forEach((box)=>{
    box.disabled = true;
});
restbtn.disabled = true;
};
const gameDraw = () => {

  champion.innerText = `Game was a Draw.`;
  greetings.innerText = "try again";
  hide.classList.remove("hide");
  disableboxes();
};
const enableboxes = () => { 
    Boxes.forEach((box)=>{
    box.disabled = false;
    box.innerText="";
});
 restbtn.disabled = false;
};
const ChechkWinner = () =>{
    for(let patterns of winpatterns){
       let pos1val = Boxes[patterns[0]].innerText;
       let pos2val = Boxes[patterns[1]].innerText;
       let pos3val = Boxes[patterns[2]].innerText;

       if(pos1val !="" && pos2val !="" && pos3val !=""){
        if(pos1val=== pos2val && pos2val===pos3val){
            champion.innerText = pos1val + "  is the winner";
            greetings.innerText = "Congraulations";
            hide.classList.remove("hide");
            disableboxes();
            return true;
        };
       };
    };
    return false;
};

newgame.addEventListener("click",again);
restbtn.addEventListener("click",again);



