export default function GameCard({ game }) {
  return (
    <div className="game-card">
      <img src={game.thumbnail} alt={game.title} />

      <div className="game-info">
        <h2>{game.title}</h2>
        <p>{game.genre}</p>

        <button>Ver detalles</button>
      </div>
    </div>
  );
}