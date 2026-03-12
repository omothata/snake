function initialize(){
    //code goes here

    // Canvas creation
    const canvas = document.getElementById('gameCanvas');
    const cont = canvas.getContext("2d");

    function clearCanvas(){
        cont.fillStyle = '#FFFFFF';
         cont.fillRect(0, 0, 300, 300);
    }
    
    clearCanvas();

    //Snake creation
    // We use an array to allow us to track the snake's movement
    let snake = [{x: 150, y: 150},  {x: 140, y: 150},  {x: 130, y: 150},  {x: 120, y: 150},  {x: 110, y: 150},];
    let score = 0;

    function drawSnakePart(snakePart){

       cont.fillStyle='#ff3';
       cont.strokeStyle = '#f07'; 
       cont.fillRect(snakePart.x, snakePart.y, 10, 10);
       cont.strokeRect(snakePart.x, snakePart.y, 10, 10);
    }

    function drawSnake() {
        snake.forEach(drawSnakePart);
    }

    drawSnake();

    //Enabling the snake to move
    let dx = 10; //starting move is to the right
    let dy = 0;  // No vertical movement
    function advanceSnake(){
        const head = {x: snake[0].x + dx, y: snake[0].y + dy};
        snake.unshift(head);
        const didEatFood = snake[0].x === foodX && snake[0].y === foodY;
        if(didEatFood) {
            score+=10;
            document.getElementById('score').innerHTML = score;
            createFood();
        } else {snake.pop();}
    }

// automating snake movement
function main() {setTimeout(function onTick() {clearCanvas(); drawFood(); advanceSnake(); drawSnake(); main();},100)}

main();
createFood();

const Direction = "right"
  
document.addEventListener('keydown', function(e) {
  if (e.key === 'ArrowLeft' && Direction!= "right"){
    dx = -10;
    dy = 0;
    Direction = "left";
  };
  if (e.key === 'ArrowRight' && Direction!= "left") {dx = 10; dy=0;
    Direction = "right";
  };
  if (e.key === 'ArrowUp' && Direction!= "down"){dx = 0; dy = -10;
    Direction = "up";
  };
  if (e.key === 'ArrowDown' && Direction!= "up") {dx = 0; dy = 10;
    Direction = "down";
  };  
});

// Generating food for the snake (randomly)
function randomTen(min, max) {
    return Math.round(Math.random()*((max-min)+min)/10)*10;
}

function createFood() {
    foodX=randomTen(0, gameCanvas.width -10);
    foodY= randomTen(0, gameCanvas.height-10);
    snake.forEach(function isFoodOnSnake(part){
        const foodIsOnSnake = part.x == foodX&& part.y==foodY;
        if(foodIsOnSnake) createFood();
    });
}

function drawFood() {
    cont.fillStyle = 'red';
    cont.strokeStyle = 'darkred';
    cont.fillRect(foodX, foodY, 10,10);
    cont.strokeRect(foodX, foodY, 10, 10);
}

}

//run code after DOM is loaded
document.addEventListener('DOMContentLoaded', initialize); 