let box=document.querySelectorAll('.box');
let resetbtn=document.querySelector('#reset-btn');
let newbtn=document.querySelector('#new-btn');
let msgcontainer=document.querySelector('.msg-container');
let msg=document.querySelector('#msg');

let turnO= true; // playerX,playerO
// enablebox();
const winpattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
const resetGame = () =>{
    turnO=true;
    enablebox();
    msgcontainer.classList.add('hide');
}

box.forEach((box) =>{
   box.addEventListener('click',() =>{
     if(turnO==true){
        box.innerText="O"
        box.style.color="black";
        turnO=false;
     }
     else {
        box.innerText="X"
        //   box.style.color="#5e97d1";
        turnO=true;
     }
     box.disabled=true;
     checkWinner();

   });
});
const enablebox = () =>{
    for(let boxes of box){
        boxes.disabled=false;
        boxes.innerText="";
    }
}
const disablebox = () =>{
    for(let boxes of box){
        boxes.disabled=true;
    }
}
 
const checkDraw = () => {
   for(let boxes of box){
      if(boxes.innerText === ""){
         return false; // abhi moves bache hain
      }
   }
   return true; // sab filled
}

const showWinner = ((winner) =>{
     msg.innerText=`Congratulation , Winner is ${winner}`;
     msgcontainer.classList.remove('hide');
     disablebox();
})
const checkWinner = () =>{
    for(let pattern of winpattern){
        let pos1= box[pattern[0]].innerText;
        let pos2=box[pattern[1]].innerText;
        let pos3= box[pattern[2]].innerText;
        if(pos1 !="" && pos2 !="" && pos3!=""){
           if(pos1===pos2 && pos2===pos3){        
            showWinner(pos1);
            return;
           }
        }
            
    };
    if(checkDraw()){
        msg.innerText = "Game Draw 😐";
        msgcontainer.classList.remove('hide');
    }
};
newbtn.addEventListener('click',resetGame);
resetbtn.addEventListener('click',resetGame);