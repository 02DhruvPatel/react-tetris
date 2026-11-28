import { COLORS, SHAPES } from "../game/constants";

function Stat({ label, value }) {
  return (
    <div className="box">
      <small>{label}</small>
      <b>{value}</b>
    </div>
  );
}

export default function SidePanel({ state }) {
  const nextType = state.bag[0];
  const shape = SHAPES[nextType];

  const cells = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const on = shape[r] && shape[r][c];
      cells.push(
        <div
          key={r * 4 + c}
          className="cell"
          style={on ? { background: COLORS[nextType] } : undefined}
        />
      );
    }
  }

  return (
    <>
      <div className="box">
        <small>Next</small>
        <div className="next">{cells}</div>
      </div>
      <Stat label="Score" value={state.score} />
      <Stat label="Lines" value={state.lines} />
      <Stat label="Level" value={state.level} />
    </>
  );
}