let boxes = document.querySelectorAll(" .box");
let reset_button = document.querySelector(".reset");
let newGameButton = document.querySelector(".new-game");
let msgContainer = document.querySelector(".msgContainer");
let msg = document.querySelector("#msg");

let turnO = true; //playerX, playerO

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
]

const resetGame =  ()=>{
    turnO = true;
    enable_boxes();
    msgContainer.classList.add("hide");
}

boxes.forEach((box)=>{
    box.addEventListener("click", ()=>{
        
        console.log("box was clicked");

        if(turnO){ //player O turn
            box.innerText = "O"
            turnO = false;
        }else{
            box.innerText = "X" //player X turn
            turnO = true;
        }
        box.disabled = true;
        checkWinner();
    });
});

let disable_boxes = () =>{
    for (let box of boxes){
        box.disabled = true;
    }
}

let enable_boxes = () =>{
    for (let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}
const showWinner = (winner) => {
    msg.innerText = `Congratualation, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disable_boxes();
}

let checkWinner = () => {

    let winnerFound = false;

    for(let pattern of winPatterns){

        let position_1_value = boxes[pattern[0]].innerText;
        let position_2_value = boxes[pattern[1]].innerText;
        let position_3_value = boxes[pattern[2]].innerText;

        // all three positions should not be empty
        if(position_1_value != "" && position_2_value != "" && position_3_value != ""){

            if(position_1_value === position_2_value && position_2_value === position_3_value){

                console.log("winner", position_1_value);

                winnerFound = true;
                showWinner(position_1_value);
                return;
            }
        }
    }

    // DRAW LOGIC
    let allFilled = true;

    for(let box of boxes){
        if(box.innerText === ""){
            allFilled = false;
            break;
        }
    }

    if(allFilled && !winnerFound){
        msg.innerText = "Game Draw!";
        msgContainer.classList.remove("hide");
        disable_boxes();
    }
}

newGameButton.addEventListener("click", resetGame);
reset_button.addEventListener("click", resetGame);