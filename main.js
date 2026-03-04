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
    function advanceSnake(dx, dy){
        const head = {x: snake[0].x + dx, y: snake[0].y + dy};
        snake.unshift(head);
        snake.pop();
        drawSnake();
    }
    
    document.addEventListener('keydown', function(e) {
  if (e.key === 'ArrowLeft')  advanceSnake(-10, 0);
  if (e.key === 'ArrowRight') advanceSnake(10, 0);
  if (e.key === 'ArrowUp')    advanceSnake(0, -10);
  if (e.key === 'ArrowDown')  advanceSnake(0, 10);
});
    

}

//run code after DOM is loaded
document.addEventListener('DOMContentLoaded', initialize); 