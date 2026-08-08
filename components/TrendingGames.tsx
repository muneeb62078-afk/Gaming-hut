export default function TrendingGames() {
  const games = [
    "🔥 Subway Runner",
    "🏎 Speed Racer",
    "👥 Stick Duel",
    "⚽ Soccer Stars",
    "🧩 Puzzle Master",
    "♟ Chess Battle",
  ];

  return (
    <section
      style={{
        backgroundColor: "#0f172a",
        color: "white",
        padding: "50px",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "40px",
          marginBottom: "30px",
        }}
      >
        🔥 Trending Games
      </h2>

      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
        }}
      >
        {games.map((game, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "#1f2937",
              marginBottom: "15px",
              padding: "18px",
              borderRadius: "10px",
              fontSize: "22px",
            }}
          >
            {index + 1}. {game}
          </div>
        ))}
      </div>
    </section>
  );
}