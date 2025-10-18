const player1=document.querySelector('#player1btn')
const player2=document.querySelector('#player2btn')
const score1=document.querySelector('#player1')
const score2=document.querySelector('#player2')
const reset=document.querySelector('#reset')
const maxscore=document.querySelector('#playfor')

let p1score=0;
let p2score=0;
let winningscore=0;
let gameOver=false;

player1.addEventListener('click', function(){
    if(!gameOver){
    p1score+=1;
        
    score1.innerText = `${p1score}`
        if(p1score === winningscore){
            gameOver=true;
            score1.classList.add('winner');
            score2.classList.add('loser');
            
        }
    }
})

player2.addEventListener('click', function(){
    if(!gameOver){
    p2score+=1;
    score2.innerText=`${p2score}`
    if(p2score === winningscore){
        gameOver=true;
        score2.classList.add('winner');
        score1.classList.add('loser');
    }
    }
})

maxscore.addEventListener('change', function(){
    winningscore = parseInt(maxscore.value);
    gameOver = false;
    p1score = 0;
    p2score = 0;
    score1.innerText = `${p1score}`;
    score2.innerText = `${p2score}`;
    score2.classList.remove('winner', 'loser');
    score1.classList.remove('loser', 'winner');
});

reset.addEventListener('click', function(){
    gameOver=false;
    p1score=0;
    p2score=0;
    score1.innerText = `${p1score}`;
    score2.innerText = `${p2score}`;
    score2.classList.remove('winner', 'loser');
    score1.classList.remove('loser', 'winner');
})