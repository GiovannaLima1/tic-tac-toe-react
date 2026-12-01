import { useState } from "react";
import Square from "../Square/Square";
import "./Board.css";

function calcularVencedor(squares) {
  const linhasVencedoras = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [a, b, c] of linhasVencedoras) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }

  return null;
}

function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winner = calcularVencedor(squares);
  const isBoardFull = squares.every((cell) => cell !== null);
  const isDraw = !winner && isBoardFull;

  function handleSquareClick(index) {
    if (winner || squares[index]) {
      return;
    }

    const nextSquares = squares.slice();
    nextSquares[index] = xIsNext ? "X" : "O";

    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  function handleNewGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  let statusMessage;
  if (winner) {
    statusMessage = `Vencedor: ${winner}`;
  } else if (isDraw) {
    statusMessage = "Empate";
  } else {
    statusMessage = `Próximo jogador: ${xIsNext ? "X" : "O"}`;
  }

  return (
    <div className="board-container">
      <p className="status">{statusMessage}</p>

      <div className="board-grid">
        {squares.map((value, index) => (
          <Square
            key={index}
            value={value}
            onSquareClick={() => handleSquareClick(index)}
          />
        ))}
      </div>

      <button type="button" className="reset-button" onClick={handleNewGame}>
        Novo Jogo
      </button>
    </div>
  );
}

export default Board;