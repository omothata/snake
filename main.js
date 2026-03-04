function initialize(){
    //code goes here

    // Canvas creation
    const canvas = document.getElementById('gameCanvas');
    const cont = canvas.getContext("2d");

    cont.fillStyle = '#FFFFFF';
    cont.fillRect(0, 0, 300, 300);

    //Snake creation
    // We use an array to allow us to track the snake's movement
    let snake = [{x: 150, y: 150},  {x: 140, y: 150},  {x: 130, y: 150},  {x: 120, y: 150},  {x: 110, y: 150},];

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

    //Enabling the snake to move horizontally
}

//run code after DOM is loaded
document.addEventListener('DOMContentLoaded', initialize); 