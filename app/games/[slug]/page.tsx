import Image from "next/image";
import Link from "next/link";
import { games } from "../../../data/games";
import { notFound } from "next/navigation";
import GameGrid from "../../../components/GameGrid";

export default async function GamePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const game = games.find((g) => g.slug === slug);

  if (!game) {
    notFound();
  }

  const relatedGames = games.filter(
    (g) => g.category === game.category && g.id !== game.id
  );

  return (
    <main
      style={{
        background: "#0f172a",
        color: "white",
        minHeight: "100vh",
        padding: "50px",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <div
  style={{
    marginBottom: "25px",
    color: "#94a3b8",
    fontSize: "16px",
  }}
>
  <Link
    href="/"
    style={{
      color: "#60a5fa",
      textDecoration: "none",
    }}
  >
    Home
  </Link>

  {" > "}

  <Link
    href="/games"
    style={{
      color: "#60a5fa",
      textDecoration: "none",
    }}
  >
    Games
  </Link>

  {" > "}

  <span>{game.title}</span>
</div>
        <Image
          src={game.image}
          alt={game.title}
          width={500}
          height={300}
          style={{
            borderRadius: "16px",
            display: "block",
            margin: "0 auto 30px",
          }}
        />

        <h1>{game.title}</h1>

        <h2>{game.rating}</h2>

        <p>
          <strong>Category:</strong> {game.category}
        </p>

        <p
          style={{
            maxWidth: "700px",
            margin: "30px auto",
            fontSize: "20px",
          }}
        >
          {game.description}
        </p>

        <Link href={`/play?slug=${game.slug}`}>
          <button
            style={{
              background: "#22c55e",
              color: "white",
              padding: "15px 35px",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "20px",
            }}
          >
            ▶ Play Now
          </button>
        </Link>
      </div>

      <hr
        style={{
          margin: "60px 0",
          borderColor: "#334155",
        }}
      />

      <h2
        style={{
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        🎯 You May Also Like
      </h2>

      {relatedGames.length > 0 ? (
        <GameGrid games={relatedGames} />
      ) : (
        <p
          style={{
            textAlign: "center",
            color: "#94a3b8",
          }}
        >
          No related games found.
        </p>
      )}
    </main>
  );
}