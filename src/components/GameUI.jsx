export default function GameUI({ state, onRestart }) {
  return (
    <div className="ui-shell">
      <header className="top-panel glass">
        <div>
          <p className="eyebrow">Luxury Runner</p>
          <h1>Fashion Runway</h1>
        </div>
        <div className="stats">
          <div className="stat">
            <span>Current Score</span>
            <strong>{state.score}</strong>
          </div>
          <div className="stat">
            <span>Heel Height</span>
            <strong>{state.heelHeight}</strong>
          </div>
          <div className="stat">
            <span>Current Speed</span>
            <strong>{state.speed.toFixed(1)}</strong>
          </div>
          <div className="stat">
            <span>Best Score</span>
            <strong>{state.bestScore}</strong>
          </div>
        </div>
      </header>

      <div className="control-hint glass">
        <span>A / D</span>
        <span>Arrow Keys</span>
      </div>

      {state.gameOver && (
        <div className="game-over-backdrop">
          <section className="game-over glass">
            <p className="eyebrow">Show Finished</p>
            <h2>Game Over</h2>
            <p>Topuk yüksekliği bitti. Daha iyi bir yürüyüş için tekrar podyuma çık.</p>
            <div className="end-stats">
              <span>Score: {state.score}</span>
              <span>Best: {state.bestScore}</span>
            </div>
            <button type="button" onClick={onRestart}>Restart</button>
          </section>
        </div>
      )}
    </div>
  );
}
