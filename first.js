/* 
| Player     | Computer    | Winner        |
| ----------- | ----------- | ------------- |
| Rock        | Scissors    | Rock wins     |
| Scissors    | Paper       | Scissors wins |
| Paper       | Rock        | Paper wins    |
| Rock        | Paper       | Paper wins    |
| Paper       | Scissors    | Scissors wins |
| Scissors    | Rock        | Rock wins     |
| Same choice | Same choice | Draw          |
*/

const control = document.getElementById('controls');
const pl_score = document.getElementById("player-score");
const com_score = document.getElementById("computer-score");

const computer_moves = ["rock","paper","scissor"];
let playerscore = 0;
let computerscore = 0;
    const image1 = document.getElementById('player-hand');
    const image2 = document.getElementById('computer-hand');
    const result =  document.getElementById('result-message');

    const images = {
          rock: "./icons/Stone.png",
          paper: "./icons/paper.png",
           scissor: "./icons/scissors.png"
    };

    const playerwin = [["rock","scissor"],["scissor","paper"],["paper","rock"]]

control.addEventListener('click',(event)=>{
    

    if (event.target.tagName !== "BUTTON") {
        return;
    }

          console.log(event.target.id);
          const playermoves = event.target.id;
          const index = Math.floor((Math.random() * 3));
          const  computermoves = computer_moves[index];
          image1.src = images[playermoves];
          image2.src = images[computermoves];

           console.log(event.target);

          if(playermoves === computermoves){
           
                  result.innerText = "Match is draw";
                   return;
          }

          for (let [winningMove, losingMove] of playerwin) {
                      if (playermoves === winningMove && computermoves === losingMove) {
                                    playerscore++;
                                    result.innerText = `player wins`;
                                   pl_score.textContent = playerscore;
                                     return;
                             }
            }


         
                     computerscore++;
                     result.innerText = `computer wins`;
                     com_score.textContent = computerscore;
        
});


const reset = document.getElementById("reset");

reset.addEventListener('click',()=>{

                  playerscore = 0;
                  computerscore = 0;

             pl_score.textContent = 0;
             com_score.textContent = 0;

             result.innerText = " ";

          image1.src = images["rock"];
          image2.src = images["rock"];
});

   /*<img src="./icons/scissors.png">*/