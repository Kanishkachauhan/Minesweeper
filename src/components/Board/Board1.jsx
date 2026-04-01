import React from 'react'
import './Board1.css'


function Board1() {
  function emptyCellChecker(row, col, newBoard) {
  if (row < 0 || col < 0 || row >= 10 || col >= 10) return;

  const cell = newBoard[row][col];

  if (cell.isRevealed) return;

  if (cell.points !== 0) return; 

  cell.isRevealed = true;

  for (let i = row - 1; i <= row + 1; i++) {
    for (let j = col - 1; j <= col + 1; j++) {

      if (i === row && j === col) continue;

      emptyCellChecker(i, j, newBoard);
    }
  }
}

  function handleBombs(newBoard, row, col){
    let  mines = 15;
    let rows = 10;
    let cols =10;
    while(mines>0){
      const randRow=Math.floor(Math.random()*rows);
      const randCol=Math.floor(Math.random()*cols);
      if(!newBoard[randRow][randCol].isMine && !(randRow === row && randCol===col)){
        newBoard[randRow][randCol].isMine=true;
        mines--;
      }

    }

    for(let i = 0; i < rows; i++){
  for(let j = 0; j < cols; j++){

    if(newBoard[i][j].isMine){

      handlePoints(newBoard,  i, j);


    }

  }
}
  }

  function handlePoints(newBoard, rows, cols){
  for(let i = rows-1; i <= rows+1; i++){
    for(let j = cols-1; j <= cols+1; j++) {

      if(
        i >= 0 && j >= 0 &&
        i < 10 && j < 10 &&
        !newBoard[i][j].isMine   
      ){
        newBoard[i][j].points++;
      }

    }
  }
}
   
  const createBoard=()=>{
    const rows=10;
    const cols=10;

    
    const board=[];
    for(let i=0;i<rows;i++){
      const row=[];
      for(let j=0;j<cols;j++){
        row.push({
          isMine:false,
          isRevealed:false,
          points:0
        })


    }
   
    board.push(row);
  }

//    while(mines>0){
//       const randRow=Math.floor(Math.random()*rows);
//       const randCol=Math.floor(Math.random()*cols);
//       if(!board[randRow][randCol].isMine){
//         board[randRow][randCol].isMine=true;
//         mines--;
//       }

//     }
//     for(let i = 0; i < rows; i++){
//   for(let j = 0; j < cols; j++){

//     if(board[i][j].isMine){

//       handlePoints(board,  rows, cols);

//       // for(let x = -1; x <= 1; x++){
//       //   for(let y = -1; y <= 1; y++){

//       //     const newRow = i + x;
//       //     const newCol = j + y;

//       //     if(
//       //       newRow >= 0 && newRow < rows &&
//       //       newCol >= 0 && newCol < cols &&
//       //       !(newRow === i && newCol === j) &&
//       //       !board[newRow][newCol].isMine
//       //     ){
//       //       board[newRow][newCol].adjacentCells++;
//       //     }

//       //   }
//       // }

//     }

//   }
// }

  return board;
}
function playAgain(){
  setBoard(createBoard());
  setFirstClick(true);
  setGameOver(false);

}
  const [board, setBoard] = React.useState(createBoard());
  const [firstClick, setFirstClick] = React.useState(true);
  const [gameOver, setGameOver] = React.useState(false);


  const handleCellClick = (row, col) => {

  const newBoard = board.map(r =>
    r.map(cell => ({ ...cell }))
  );

  if (firstClick) {
    handleBombs(newBoard, row, col);
    setFirstClick(false);
  }

  const cell = newBoard[row][col];

  if (cell.isRevealed) return;

  
  if (cell.isMine) {

    
    for (let i = 0; i < 10; i++) {
      for (let j = 0; j < 10; j++) {
        if (newBoard[i][j].isMine) {
          newBoard[i][j].isRevealed = true;
        }
      }
    }

    setBoard(newBoard);
    setGameOver(true);

    return;

    
  }

  
  if (cell.points !== 0) {
    cell.isRevealed = true;
    setBoard(newBoard);
    return;
  }

  emptyCellChecker(row, col, newBoard);
  setBoard(newBoard);
};
    
    

  return (
   <div className="board-container">
  {board.map((row, i) => {
    return (
      <div key={i} className="row">
        {row.map((cell, j) => {

          let cellClass = "cell";

          if (cell.isRevealed) {
            cellClass += " revealed";
            if (cell.isMine) {
              cellClass += " bomb";
            } else {
              cellClass += " number";
            }
          }

          return (
            <div
              key={j}
              className={cellClass}
              onClick={() => handleCellClick(i, j)}
            >
              {cell.isRevealed
                ? cell.isMine
                  ? "💣"
                  : cell.points || ""
                : ""}
            </div>
          );
        })}
      </div>
    );
  })}
  {gameOver && (
  <div className="popup-overlay">
    <div className="popup">
      <h2>💣 Game Over!</h2>
      <button onClick={playAgain}>Play Again</button>
    </div>
  </div>
)}

  <button className="play-btn" onClick={playAgain}>
    🎮 Play Again
  </button>
</div>
   
  )
}

export default Board1;
