import { useReducer, useEffect } from "react";
import { reducer, init } from "../game/reducer";

const KEYS = {
  ArrowLeft: { type: "move", dx: -1 },
  ArrowRight: { type: "move", dx: 1 },
  ArrowDown: { type: "soft" },
  ArrowUp: { type: "rotate" },
  " ": { type: "hard" },
  p: { type: "pause" },
  P: { type: "pause" },
};

export default function useTetris() {
  const [state, dispatch] = useReducer(reducer, null, init);
  const speed = Math.max(100, 800 - (state.level - 1) * 70);

  // Gravity: move the piece down on a timer
  useEffect(() => {
    if (state.over || state.paused) return;
    const id = setInterval(() => dispatch({ type: "tick" }), speed);
    return () => clearInterval(id);
  }, [speed, state.over, state.paused]);

  // Keyboard controls
  useEffect(() => {
    const onKey = (e) => {
      const action = KEYS[e.key];
      if (!action) return;
      e.preventDefault();
      dispatch(action);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return { state, dispatch };
}