"use client";

import { useState } from "react";

// Real cards from the Impostor deck:
// https://github.com/lawynnj/impostor-word-game/blob/main/src/wordPairs.js
const CARDS = [
  { word: "Shark", hint: "Sea predator" },
  { word: "Pineapple", hint: "Fruit" },
  { word: "Ja Morant", hint: "Rookie of the Year" },
  { word: "Batman", hint: "Superhero film" },
  { word: "Skiing", hint: "Winter sport" },
  { word: "Sushi", hint: "Japanese dish" },
  { word: "Lion", hint: "Big cat" },
];

export function Deal() {
  const [index, setIndex] = useState(0);
  const { word, hint } = CARDS[index];

  return (
    <div className="deal">
      <div className="cards" aria-live="polite">
        <div className="card light" key={`w${index}`}>
          <span>Everyone else sees</span>
          <strong>{word}</strong>
        </div>
        <div className="card dark" key={`h${index}`}>
          <span>The impostor sees</span>
          <strong>{hint}</strong>
        </div>
      </div>
      <button type="button" onClick={() => setIndex((index + 1) % CARDS.length)}>
        Deal another
      </button>
    </div>
  );
}
