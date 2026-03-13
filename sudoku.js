const sudokuboard = document.getElementById('sudoku');

function createboard() {
  sudokuboard.innerHTML = '';
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const input = document.createElement('input');
      input.setAttribute('type', 'text');
      input.setAttribute('maxlength', '1');
      input.classList.add('cell');
      if (row % 3 === 0) input.style.borderTop = '2px solid black';
      if (col % 3 === 0) input.style.borderLeft = '2px solid black';
      if (row === 8) input.style.borderBottom = '2px solid black';
      if (col === 8) input.style.borderRight = '2px solid black';
      sudokuboard.appendChild(input);
    }
  }
}


function generatepuzzle(mode) {
  const puzzles = {
    easy: '672..8..183...56...4.63.8.7.2..16..4...49.18..1538...2..7.....63.6.5..18.....9753',
    medium: '..6.45.788.1..6943....91...7.....8.568...9.3.2.9..8..75.8.1..2.3..6.7....97.54386',
    hard: '.....6....59.....82....8....45........3........6..3.54...325..6..................',
  };
  return puzzles[mode] || '';
}

function fillpuzzle(puzzle) {
  const cells = sudokuboard.querySelectorAll('.cell');
  for (let i = 0; i < puzzle.length; i++) {
    if (puzzle[i] !== '.') {
      cells[i].value = puzzle[i];
      cells[i].readOnly = true;
      cells[i].style.backgroundColor = '#eee';
    }
  }
}
let intervalId;
let seconds = 0;

function timer() {
  clearInterval(intervalId); // reset timer if already running
  seconds = 0;
  const timerDisplay = document.getElementById('timer');
  intervalId = setInterval(() => {
    seconds++;
    timerDisplay.textContent = `Time: ${seconds}s`;
  }, 1000);
}

function startGame() {
  createboard();
  timer();
  const mode = document.getElementById('mode').value;
  const puzzle = generatepuzzle(mode);
  fillpuzzle(puzzle);
}


function checksolution() {
  const cells = sudokuboard.querySelectorAll('.cell');
  const board = Array.from(cells).map(cell => cell.value || '.');
  
  const resultDiv = document.getElementById('result');

  if (board.includes('.')) {
    resultDiv.textContent=`fill all the cells before checking!`;
    resultDiv.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  if (isValidSudoku(board)) {
    clearInterval(intervalId); // Stop the timer
    const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');
    resultDiv.textContent = `✅ Correct! Well done!\nTime taken: ${mins}:${secs} minutes!`;
    resultDiv.style.color = 'green';
  } else {
    resultDiv.textContent = '❌ Incorrect solution. Keep trying!';
    resultDiv.style.color = 'red';
  }
  resultDiv.scrollIntoView({ behavior: 'smooth' });
}


function isValidSudoku(board) {
  for (let i = 0; i < 9; i++) {
    const row = new Set();
    const col = new Set();
    for (let j = 0; j < 9; j++) {
      const rowval = board[i * 9 + j];
      if (rowval !== '.' && row.has(rowval)) return false;
      row.add(rowval);

      const colval = board[j * 9 + i];
      if (colval !== '.' && col.has(colval)) return false;
      col.add(colval);
    }
  }

  for (let boxRow = 0; boxRow < 3; boxRow++) {
    for (let boxCol = 0; boxCol < 3; boxCol++) {
      const box = new Set();
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
          const val = board[(boxRow * 3 + row) * 9 + (boxCol * 3 + col)];
          if (val !== '.' && box.has(val)) return false;
          box.add(val);
        }
      }
    }
  }

  return true;
}

function clearBoard() {
  var cells = sudokuboard.querySelectorAll('.cell');
  cells.forEach(function(cell) {
    if (!cell.readOnly) {
      cell.value = '';
    }
  });
}


createboard();