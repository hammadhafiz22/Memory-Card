const cards = document.querySelectorAll(".card");
const flipsCountEl = document.getElementById("flips-count");
const scoreCountEl = document.getElementById("score-count");
const restartBtn = document.getElementById("restart-btn");
const nextBtn = document.getElementById("next-btn");

let matchedcard = 0;
let cardOne, cardTwo;
let disableDeck = false;
let flips = 0;
let score = 0;

function  flipcard (e) {
    let clickedcard = e.target.closest(".card");
   if(clickedcard !== cardOne && !disableDeck && !clickedcard.classList.contains("flip") && !clickedcard.classList.contains("matched")){
     clickedcard.classList.add("flip");
   if(!cardOne){
     cardOne = clickedcard;
     return;
   }
    cardTwo = clickedcard;
    disableDeck = true;
    flips++;
    updateFlips();
    let cardOneimg = cardOne.querySelector("img").src,
    cardTwoimg = cardTwo.querySelector("img").src;
    matchCards(cardOneimg, cardTwoimg); 
   }
}

function  matchCards(img1, img2) {
   if(img1 === img2 ){
    matchedcard++;
    score++;
    updateScore();
    if(matchedcard == 8){
       setTimeout(() =>{
        shuffleCard();
       }, 1000);
    }
    cardOne.classList.add("matched");
    cardTwo.classList.add("matched");
    cardOne = cardTwo = "";
    disableDeck = false;
    return;
   }
    
   setTimeout(() =>{
    cardOne.classList.add("shake");
    cardTwo.classList.add("shake");
   },400)
   
    setTimeout(() =>{
    cardOne.classList.remove("shake", "flip");
    cardTwo.classList.remove("shake", "flip");
    cardOne = cardTwo = "";
    disableDeck = false;
    },1200)
}

function shuffleCard(){
   matchedcard = 0;
   cardOne = cardTwo = "";
    disableDeck = false;
   let arr = [1, 2, 3, 4, 5, 6, 7, 8,  1, 2, 3, 4, 5, 6, 7, 8];
   arr.sort(() => Math.random() > 0.5 ? 1 : -1);
  
  
    cards.forEach((card, index) => {
    card.classList.remove("flip", "matched");
    let imgTag = card.querySelector("img");
    imgTag.src = `images/img-${arr[index]}.png`;
    
});
}

function updateFlips() {
    flipsCountEl.textContent = flips;
}

function updateScore() {
    scoreCountEl.textContent = score;
}

function resetGame() {
    matchedcard = 0;
    cardOne = cardTwo = "";
    disableDeck = false;
    flips = 0;
    score = 0;
    updateFlips();
    updateScore();
    shuffleCard();
}

function nextGame() {
    matchedcard = 0;
    cardOne = cardTwo = "";
    disableDeck = false;
    flips = 0;
    score = 0;
    updateFlips();
    updateScore();
    shuffleCard();
}

restartBtn.addEventListener("click", resetGame);
nextBtn.addEventListener("click", nextGame);

shuffleCard();

cards.forEach(card => {
    card.addEventListener("click", flipcard)
    
})
