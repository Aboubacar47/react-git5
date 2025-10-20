// src/App.js
import React, { useState } from "react";
import Child from "./Child";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Compteur : {count}</h1>
      <button onClick={() => setCount(count + 1)}>Incrémenter</button>
      <Child number={count} />
    </div>
  );
}

export default App;