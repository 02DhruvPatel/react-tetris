import { WIDTH, HEIGHT, POINTS } from "./constants";
import { emptyBoard, rotate, fillBag, makePiece, collides } from "./logic";

export function init() {
  const bag = fillBag([]);
  return {
    board: emptyBoard(),
    piece: makePiece(bag[0]),
    bag: fillBag(bag.slice(1)),
    score: 0,
    lines: 0,
    level: 1,
    over: false,
    paused: false,
  };
}

// Merge the piece into the board, clear full rows, spawn the next piece
function lock(state) {
  const board = state.board.map((row) => row.slice());
  const { matrix, x, y, type } = state.piece;

  matrix.forEach((row, r) =>
    row.forEach((v, c) => {
      if (v && y + r >= 0) board[y + r][x + c] = type;
    })
  );

  const kept = board.filter((row) => row.some((cell) => !cell));
  const cleared = HEIGHT - kept.length;
  while (kept.length < HEIGHT) kept.unshift(Array(WIDTH).fill(0));

  const lines = state.lines + cleared;
  const piece = makePiece(state.bag[0]);

  return {
    ...state,
    board: kept,
    lines,
    level: Math.floor(lines / 10) + 1,
    score: state.score + POINTS[cleared] * state.level,
    piece,
    bag: fillBag(state.bag.slice(1)),
    over: collides(kept, piece.matrix, piece.x, piece.y),
  };
}

export function reducer(state, action) {
  if (action.type === "restart") return init();
  if (action.type === "pause") {
    return state.over ? state : { ...state, paused: !state.paused };
  }
  if (state.over || state.paused) return state;

  const { piece, board } = state;

  switch (action.type) {
    case "tick":
    case "soft": {
      if (!collides(board, piece.matrix, piece.x, piece.y + 1)) {
        return {
          ...state,
          piece: { ...piece, y: piece.y + 1 },
          score: state.score + (action.type === "soft" ? 1 : 0),
        };
      }
      return lock(state);
    }
    case "move": {
      if (collides(board, piece.matrix, piece.x + action.dx, piece.y)) return state;
      return { ...state, piece: { ...piece, x: piece.x + action.dx } };
    }
    case "rotate": {
      const matrix = rotate(piece.matrix);
      // Simple wall kicks: try shifting sideways if rotation doesn't fit
      for (const kick of [0, -1, 1, -2, 2]) {
        if (!collides(board, matrix, piece.x + kick, piece.y)) {
          return { ...state, piece: { ...piece, matrix, x: piece.x + kick } };
        }
      }
      return state;
    }
    case "hard": {
      let y = piece.y;
      while (!collides(board, piece.matrix, piece.x, y + 1)) y++;
      return lock({
        ...state,
        piece: { ...piece, y },
        score: state.score + 2 * (y - piece.y),
      });
    }
    default:
      return state;
  }
}