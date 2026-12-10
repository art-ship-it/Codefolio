'use client';

import { useState } from "react";

const appleSprite = "data:image/png;base64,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";

export default function ShootTheFruit() {
  const [apple, setApple] = useState({ x: 420, y: 300 });
  const [score, setScore] = useState(0);
  const [playing, setPlaying] = useState(true);

  function moveApple() {
    setApple({ x: 65 + Math.random() * 670, y: 65 + Math.random() * 470 });
  }

  function hitApple(event: React.MouseEvent<HTMLImageElement>) {
    event.stopPropagation();
    if (!playing) return;
    setScore(value => value + 1);
    moveApple();
  }

  function miss() {
    if (playing) setPlaying(false);
  }

  function restart() {
    setScore(0);
    setPlaying(true);
    moveApple();
  }

  return (
    <section className="fruit-game" aria-label="Play Shoot the fruit">
      <div className="fruit-game-top">
        <div><span className="fruit-game-kicker">PLAY IN YOUR BROWSER</span><h2>Shoot the fruit</h2></div>
        <div className="fruit-game-score"><span>SCORE</span><strong>{score.toString().padStart(2, "0")}</strong></div>
      </div>
      <p className="fruit-game-instruction">Click the apple. Don't miss.</p>
      <div className="fruit-game-stage" onPointerDown={miss} role="application" aria-label="Game area. Click the apple to score. Clicking elsewhere ends the game.">
        <span className="fruit-game-stage-label">PGZERO · BROWSER EDITION</span>
        {playing ? (
          <img
            className="fruit-game-apple"
            src={appleSprite}
            alt="Apple target"
            draggable={false}
            onPointerDown={event => event.stopPropagation()}
            onClick={hitApple}
            style={{ left: `${apple.x / 8}%`, top: `${apple.y / 6}%` }}
          />
        ) : (
          <div className="fruit-game-over">
            <span>GAME OVER</span>
            <strong>{score} {score === 1 ? "hit" : "hits"}</strong>
            <button type="button" onClick={event => { event.stopPropagation(); restart(); }}>PLAY AGAIN <span>↗</span></button>
          </div>
        )}
        <span className="fruit-game-coordinate">800 × 600</span>
      </div>
      <p className="fruit-game-note">A browser-playable version of the original Pygame Zero game. One miss ends the round.</p>
    </section>
  );
}
