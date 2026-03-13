import Link from "next/link";

async function getGame(id) {
  const response = await fetch(`https://www.freetogame.com/api/game?id=${id}`);
  const data = await response.json();
  return data;
}

export default async function GameDetail({ params }) {

  const { gameId } = await params;   // 👈 SOLUCIÓN AL ERROR

  const game = await getGame(gameId);

  return (
    <div className="game-detail-container">

      <h1 className="game-title">{game.title}</h1>

      <img
        src={game.screenshots?.[0]?.image || game.thumbnail}
        alt={game.title}
        className="game-detail-image"
      />

      <p className="game-description">
        {game.description}
      </p>

      <div className="game-info-detail">
        <p><strong>Género:</strong> {game.genre}</p>
        <p><strong>Plataforma:</strong> {game.platform}</p>
        <p><strong>Editor:</strong> {game.publisher}</p>
        <p><strong>Lanzamiento:</strong> {game.release_date}</p>
      </div>

      <div className="detail-buttons">

        <a
          href={game.game_url}
          target="_blank"
          className="play-button"
        >
          Jugar ahora
        </a>

        <Link href="/">
          <button className="back-button">
            Volver al inicio
          </button>
        </Link>

      </div>

    </div>
  );
}