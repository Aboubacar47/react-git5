// src/Child.js
import React from "react";

function Child({ number }) {
  return (
    <div>
      <h2>Valeur reçue : {number}</h2>
    </div>
  );
}

export default Child;