import "./App.css";
import useTetris from "./hooks/useTetris";
import Board from "./components/Board";
import SidePanel from "./components/SidePanel";
import Controls from "./components/Controls";

export default function App() {
  const { state, dispatch } = useTetris();

  return (
    <div className="game">
      <Board state={state} dispatch={dispatch} />
      <div className="side">
        <SidePanel state={state} />
        <Controls dispatch={dispatch} />
      </div>
    </div>
  );
}