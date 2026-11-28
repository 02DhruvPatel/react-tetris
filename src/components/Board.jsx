import { COLORS } from "../game/constants";
import { ghostY } from "../game/logic";

export default function Board({ state, dispatch }) {
  const { board, piece, over, paused } = state;

  // Start from locked cells, then draw ghost, then the active piece
  const grid = board.map((row) => row.map((type) => ({ type, ghost: false })));
  const gy = ghostY(board, piece);

  piece.matrix.forEach((row, r) =>
    row.forEach((v, c) => {
      if (v && gy + r >= 0 && !grid[gy + r][piece.x + c].type) {
        grid[gy + r][piece.x + c] = { type: piece.type, ghost: true };
      }
    })
  );
  piece.matrix.forEach((row, r) =>
    row.forEach((v, c) => {
      if (v && piece.y + r >= 0) {
        grid[piece.y + r][piece.x + c] = { type: piece.type, ghost: false };
      }
    })
  );

  return (
    <div className="board" aria-label="Tetris board">
      {grid.flat().map((cell, i) => {
        let style;
        if (cell.type && cell.ghost) {
          style = { boxShadow: `inset 0 0 0 2px ${COLORS[cell.type]}`, opacity: 0.45 };
        } else if (cell.type) {
          style = { background: COLORS[cell.type] };
        }
        return <div key={i} className="cell" style={style} />;
      })}

      {(over || paused) && (
        <div className="overlay">
          {over ? "Game over" : "Paused"}
          <button onClick={() => dispatch({ type: over ? "restart" : "pause" })}>
            {over ? "Play again" : "Resume"}
          </button>
        </div>
      )}
    </div>
  );
}