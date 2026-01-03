const colorCodeContainer = document.getElementById('color-code');
const optionContainer = document.getElementById('options-container');
const scoreContainer = document.getElementById('score');
let randomColor = null;
let score =0;
// GENERATING THE RANDOM NUMBER
function generateRandomNumber(min,max){
 return min + Math.floor(Math.random() * (max-min+1));
}
// console.log(generateRandomNumber(0,255));
// GENERATE THE RANDOM 3COLOR RGB 
function generateRandomColorRGB(){
   const red = generateRandomNumber(0,255);
   const green = generateRandomNumber(0,255);
   const blue = generateRandomNumber(0,255);
   return `rgb(${red}, ${green}, ${blue})`;
}

function incrementScore(){
    score+=1;
    scoreContainer.innerText= score;
}

function validateResutlt(el){
    // console.log(el.target);
    const selectedColor = el.target.style.backgroundColor;
    if(selectedColor=== randomColor){
           incrementScore();
    }else{
        score=0;
    }
    window.localStorage.setItem('score',score);
    startGame();
}

function startGame(){
    score =Number(window.localStorage.getItem('score')) ?? 0;
    scoreContainer.innerText= score;
    optionContainer.innerHTML=null;
    randomColor = generateRandomColorRGB();
    colorCodeContainer.innerText = randomColor;

    const ansIndex = generateRandomNumber(0,5);
    for(let i=0;i<6;i++){
       const divi =  document.createElement('div');
     divi.addEventListener('click',validateResutlt)

        divi.style.backgroundColor = i === ansIndex ? randomColor : generateRandomColorRGB();
       optionContainer.append(divi);
    }

}
window.addEventListener('load',()=> startGame())