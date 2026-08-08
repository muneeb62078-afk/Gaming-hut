export default function GameCategories() {
  const categories = [
    "🎮 Action",
    "🏎 Racing",
    "👥 Two Player",
    "⚽ Sports",
    "🧩 Puzzle",
    "🧠 Strategy",
  ];

  return (
    <section
      style={{
        padding: "40px",
        background: "#111827",
        color: "white",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
        Game Categories
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
        }}
      >
        {categories.map((category) => (
          <div
            key={category}
            style={{
              background: "#1f2937",
              padding: "25px",
              borderRadius: "12px",
              textAlign: "center",
              fontSize: "22px",
            }}
          >
            {category}
          </div>
        ))}
      </div>
    </section>
  );
}