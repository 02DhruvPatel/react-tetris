export const WIDTH = 10;
export const HEIGHT = 20;

export const SHAPES = {
  I: [[0,0,0,0],[1,1,1,1],[0,0,0,0],[0,0,0,0]],
  O: [[1,1],[1,1]],
  T: [[0,1,0],[1,1,1],[0,0,0]],
  S: [[0,1,1],[1,1,0],[0,0,0]],
  Z: [[1,1,0],[0,1,1],[0,0,0]],
  J: [[1,0,0],[1,1,1],[0,0,0]],
  L: [[0,0,1],[1,1,1],[0,0,0]],
};

export const COLORS = {
  I: "#2bb3c0", O: "#e8b923", T: "#9b5de5", S: "#4caf50",
  Z: "#e5484d", J: "#3b6fe0", L: "#f08a24",
};

export const POINTS = [0, 100, 300, 500, 800]; // by lines cleared at once