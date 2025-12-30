import { useState } from "react";

export default function Player({ initialName, symbol, isActive }) {
  const [state, setstate] = useState(false);
  const [name, editName] = useState(initialName);

  function handleClick() {
    setstate((editing) => !editing);
    // By using a function here, we are guaranteed by react that we are using latest state value
  }

  function handleChange(event) {
    editName(event.target.value);
  }

  let playerName = <span className="player-name">{name}</span>;

  if (state) {
    playerName = (
      <input type="text" required value={name} onChange={handleChange} />
    );
  }

  return (
    <li className={isActive ? "active" : undefined}>
      <span className="player">
        {playerName}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleClick}>{state ? "Save" : "Edit"}</button>
    </li>
  );
}
