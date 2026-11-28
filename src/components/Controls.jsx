export default function Controls({ dispatch }) {
  const buttons = [
    ["Left", { type: "move", dx: -1 }],
    ["Rotate", { type: "rotate" }],
    ["Right", { type: "move", dx: 1 }],
    ["Down", { type: "soft" }],
    ["Drop", { type: "hard" }],
    ["Pause", { type: "pause" }],
  ];

  return (
    <>
      <div className="pad">
        {buttons.map(([label, action]) => (
          <button key={label} onClick={() => dispatch(action)}>
            {label}
          </button>
        ))}
      </div>
      <p className="help">Keys: ← → move, ↑ rotate, ↓ soft drop, Space hard drop, P pause.</p>
    </>
  );
}