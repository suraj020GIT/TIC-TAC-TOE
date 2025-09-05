let boxes = document.querySelectorAll(".box");
let btn = document.querySelector(".reset");
let resetBtn = document.querySelector(".reset");
let newGameBtn = document.querySelector(".new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg =document.querySelector("#msg");
let turnO = true;
const winPatterns = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const resetGame =  () => {
    turnO =true;
    enableboxes();
    msgcontainer.classList.add("hide");
}

boxes.forEach((box) => { 
    box.addEventListener("click", () => {
        if(turnO){
            box.innerText ="O";
            turnO =false;
            
        } else{
            box.innerText = "X";
            turnO = true;
           
        }
        box.disabled = true;
        checkWinner();
      
       
    });
});

const disableboxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}; 
const enableboxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}; 

 

const showWinner = (winner) => {
 msg.innerText =`Congratulation  is ${winner} Winner:`;
 msgcontainer.classList.remove("hide");
 disableboxes();
}



const checkWinner = () => {
    for(pattern of winPatterns){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;
       

        if(pos1Val != "" && pos2Val != "" && pos3Val !=""){
            if(pos1Val === pos2Val &&  pos2Val === pos3Val) {
                showWinner(pos1Val);
                }
     }
 }
}
newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);