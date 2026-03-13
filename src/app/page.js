import Link from "next/link";

async function getGames() {

  const response = await fetch("https://www.freetogame.com/api/games");

  const games = await response.json();

  return games;

}

export default async function Home() {

  const games = await getGames();

  return (
    <main>

      <h1 style={{
        textAlign: "center",
        marginTop: "30px",
        fontSize: "32px"
      }}>
        Catálogo de Juegos
      </h1>

      <div className="games-container">

        {games.map((game) => (

          <div key={game.id} className="game-card">

            <img src={game.thumbnail} alt={game.title} />

            <div className="game-info">
              <h2>{game.title}</h2>
              <p>{game.genre}</p>

              <Link href={`/games/${game.id}`}>
                <button>Ver detalles</button>
              </Link>
            </div>

          </div>

        ))}

      </div>

    </main>
  );
}