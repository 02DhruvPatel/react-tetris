import { WIDTH, HEIGHT, SHAPES } from "./constants";

export const emptyBoard = () =>
  Array.from({ length: HEIGHT }, () => Array(WIDTH).fill(0));

// Rotate a matrix 90° clockwise
export const rotate = (m) => m[0].map((_, i) => m.map((r) => r[i]).reverse());

// 7-bag: shuffle all 7 pieces, deal them out, refill when low
export function fillBag(bag) {
  while (bag.length < 7) {
    const a = "IOTSZJL".split("");
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    bag = bag.concat(a);
  }
  return bag;
}

export const makePiece = (type) => ({
  type,
  matrix: SHAPES[type],
  x: Math.floor((WIDTH - SHAPES[type][0].length) / 2),
  y: 0,
});

// True if the piece at (x, y) hits a wall, the floor, or a locked block
export function collides(board, matrix, x, y) {
  for (let r = 0; r < matrix.length; r++) {
    for (let c = 0; c < matrix[r].length; c++) {
      if (!matrix[r][c]) continue;
      const nx = x + c;
      const ny = y + r;
      if (nx < 0 || nx >= WIDTH || ny >= HEIGHT) return true;
      if (ny >= 0 && board[ny][nx]) return true;
    }
  }
  return false;
}

// Row where the piece would land if dropped (for the ghost piece)
export function ghostY(board, piece) {
  let y = piece.y;
  while (!collides(board, piece.matrix, piece.x, y + 1)) y++;
  return y;
}