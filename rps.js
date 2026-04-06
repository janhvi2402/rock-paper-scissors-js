const score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  losses: 0,
  ties: 0,
};
// if(!score){
//     score={
//         wins: 0,
//         losses: 0,
//         ties: 0
//     }
// }
updateScoreElement();

let isAutoPlaying=false;
let intervalId;
function autoplay(){
  if(!isAutoPlaying){
    intervalId=setInterval(function () {
      const playmove = pickcompMove();
      playermove(playmove);
    }, 1000);
    isAutoPlaying=true;
  }
  else{
    clearInterval(intervalId);
    isAutoPlaying=false;
  }
}
document.querySelector(".js-rock-button").addEventListener('click',()=>{
  playermove('rock');
})
document.querySelector(".js-scissors-button").addEventListener('click',()=>{
  playermove('scissors');
})
document.querySelector(".js-paper-button").addEventListener('click',()=>{
  playermove('paper');
})
document.body.addEventListener('keydown',(event)=>{
  console.log(event.key);
  if(event.key==='r'){
    playermove('rock');
  }
  else if(event.key==='p'){
    playermove('paper');
  }
  else{
    playermove('scissors');
  }
})
function playermove(move) {
  let result = "";
  let compMove = pickcompMove();
  if (move === "rock") {
    if (compMove === "rock") {
      result = "Tie!!!";
    } else if (compMove === "paper") {
      result = "You lost!!!";
    } else {
      result = "You won!!!";
    }
  } else if (move === "paper") {
    if (compMove === "rock") {
      result = "You won!!!";
    } else if (compMove === "paper") {
      result = "Tie!!!";
    } else {
      result = "You lost!!!";
    }
  } else {
    if (compMove === "rock") {
      result = "You lost!!!";
    } else if (compMove === "paper") {
      result = "You won!!!";
    } else {
      result = "Tie!!!";
    }
  }
  if (result === "You won!!!") {
    score.wins += 1;
  } else if (result === "You lost!!!") {
    score.losses += 1;
  } else {
    score.ties += 1;
  }

  localStorage.setItem("score", JSON.stringify(score));

  updateScoreElement();
  document.querySelector(".js-result").innerHTML = `Result ${result}`;
  document.querySelector(".js-move").innerHTML =
    `You <img src="assets/${move}-emoji.png" alt="Rock" class="move-icon"> <img src="assets/${compMove}-emoji.png" alt="Scissor" class="move-icon"> Computer`;
}
function updateScoreElement() {
  document.querySelector(".js-score").innerHTML =
    `Wins: ${score.wins} , Losses: ${score.losses} , Ties: ${score.ties}`;
}
function pickcompMove() {
  let rdm = Math.random();
  if (rdm >= 0 && rdm <= 0.33) {
    return "rock";
  } else if (rdm >= 0.33 && rdm <= 0.66) {
    return "paper";
  } else {
    return "scissors";
  }
}
