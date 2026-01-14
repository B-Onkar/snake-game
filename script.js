const board = document.querySelector('.board')
const startBtn = document.querySelector('.btn-start')
const restartBtn = document.querySelector('.btn-restart')
const modal = document.querySelector('.modal')
const startGameModal = document.querySelector('.start-game')
const gameOverModal = document.querySelector('.game-over')

const highScoreElement = document.querySelector('#high-score')
const scoreElement = document.querySelector('#score')
const timeElement = document.querySelector('#time')

const blockHeight = 30
const blockWidth = 30

let highScore = localStorage.getItem('highScore') || 0
let score = 0
let time = `00:00`

highScoreElement.textContent = highScore

const cols = Math.floor(board.clientWidth / blockWidth)
const rows = Math.floor(board.clientHeight / blockHeight)

let intervalId = null
let timerIntervalId = null

let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
}

const blocks = []
let snake = [
  {
    x: 1,
    y: 3,
  },
  {
    x: 1,
    y: 4,
  },
  {
    x: 1,
    y: 5,
  },
];
let direction = 'down'

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${row}-${col}`] = block;
  }
}

function render() {
  let head = null;

  blocks[`${food.x}-${food.y}`].classList.add('food')

  if(direction === 'left') {
    head = {x: snake[0].x, y: snake[0].y - 1}
  }
  else if(direction === 'right') {
    head = {x: snake[0].x, y: snake[0].y + 1}
  }
  else if(direction === 'up') {
    head = {x: snake[0].x - 1, y: snake[0].y}
  }
  else if(direction === 'down') {
    head = {x: snake[0].x + 1, y: snake[0].y}
  }

  // Wall collision logic
  if(head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols)
  {
    clearInterval(intervalId)
    modal.style.display = 'flex'
    startGameModal.style.display = 'none'
    gameOverModal.style.display = 'flex'
    return;
  }

  // Food consume logic
  if(head.x == food.x && head.y == food.y) {
    blocks[`${food.x}-${food.y}`].classList.remove('food')
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };
    blocks[`${food.x}-${food.y}`].classList.add('food')
    snake.push(head)

    score += 10
    scoreElement.textContent = score

    if(score > highScore) {
      highScore = score
      highScoreElement.textContent = highScore
      localStorage.setItem('highScore', highScore.toString())
    }
  }

  snake.forEach(block => {
    blocks[`${block.x}-${block.y}`].classList.remove('fill')
  })

  snake.unshift(head)
  snake.pop()

  snake.forEach(block => {
    blocks[`${block.x}-${block.y}`].classList.add('fill')
  })
}

startBtn.addEventListener('click', () => {
  modal.style.display = 'none'
  intervalId = setInterval(() => {
    render()
  }, 300)
  timerIntervalId = setInterval(() => {
    let [minutes, seconds] = time.split(':').map(Number)
    if(seconds == 59) {
      minutes+=1
      seconds = 0
    }
    else {
      seconds+=1
    }
    time = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
    timeElement.textContent = time
  }, 1000)
})

restartBtn.addEventListener('click', restartGame)

function restartGame() {
  blocks[`${food.x}-${food.y}`].classList.remove('food')

  snake.forEach(block => {
    blocks[`${block.x}-${block.y}`].classList.remove('fill')
  })

  score = 0
  scoreElement.textContent = score
  time = `00:00`
  timeElement.textContent = time

  modal.style.display = 'none';
  direction = 'down';
  snake = [{x: 1, y: 3},{x: 1, y: 4}, {x: 1, y: 5}];
  food = {x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols),};
  intervalId = setInterval(() => { render() }, 300);
}



addEventListener('keydown', e => {
  if(e.key === 'ArrowLeft') {
    direction = 'left'
  }
  else if(e.key === 'ArrowRight') {
    direction = 'right'
  }
  else if(e.key === 'ArrowUp') {
    direction = 'up'
  }
  else if(e.key === 'ArrowDown') {
    direction = 'down'
  }
})