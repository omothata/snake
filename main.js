function initialize(){
    
    //Variables
    const canvas = document.getElementById('gameCanvas');
    const cont = canvas.getContext("2d");
    // We use an array to allow us to track the snake's movement
    let snake = [{x: 150, y: 150},  {x: 140, y: 150},  {x: 130, y: 150},  {x: 120, y: 150},  {x: 110, y: 150},];
    let score = 0;
    let dx = 10; //starting move is to the right
    let dy = 0;  // No vertical movement
    let Direction = "right";

    // Begin the game
    main();
    createFood();

    // Change the snake's direction when keys are pressed
    document.addEventListener('keydown', function(e) {
        console.log(Direction);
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


    function clearCanvas(){
        cont.fillStyle = '#fff3b0';
         cont.fillRect(0, 0, 300, 300);
    }
    
    
    // Snake creation
    function drawSnakePart(snakePart){

       cont.fillStyle='#e5a657';
       cont.strokeStyle = '#b53324'; 
       cont.fillRect(snakePart.x, snakePart.y, 10, 10);
       cont.strokeRect(snakePart.x, snakePart.y, 10, 10);
    }

    function drawSnake() {
        snake.forEach(drawSnakePart);
    }

    //Enabling the snake to move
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
function main() {

    if(didGameEnd()) return;

    setTimeout(function onTick() {
        clearCanvas(); 
        drawFood(); 
        advanceSnake(); 
        drawSnake(); 
        main();},100)}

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
    cont.fillStyle = '#ed6335';
    cont.strokeStyle = '#e9311a';
    cont.fillRect(foodX, foodY, 10,10);
    cont.strokeRect(foodX, foodY, 10, 10);
}

// Check if the game should end
function didGameEnd() {
    for(let i=4; i<snake.length; i++){
        const didCollide = snake[i].x === snake[0].x && snake[i].y === snake[0].y;
        if(didCollide) return true;
    }

    const hitLeftWall = snake[0].x < 0;
    const hitRightWall = snake[0].x > gameCanvas.width -10;
    const hitTopWall = snake[0].y < 0;
    const hitBottomWall = snake[0].y > gameCanvas.height - 10;

    return hitLeftWall || hitRightWall || hitTopWall || hitBottomWall;
}

}

//run code after DOM is loaded
document.addEventListener('DOMContentLoaded', initialize); 