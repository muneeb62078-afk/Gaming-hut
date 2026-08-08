"use client";

import { useState } from "react";
import { games } from "../data/games";
import GameCard from "./GameCard";

export default function GameCards() {
 const [selectedCategory, setSelectedCategory] = useState("All");
  
 const filteredGames = games.filter(
  (game) =>
    selectedCategory === "All" ||
    game.category === selectedCategory
);

 return (
    <section
      style={{
        padding: "50px",
        background: "#0f172a",
        color: "white",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
        🎮 Popular Games
      </h2>

<div
  style={{
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "30px",
  }}
>
  {["All", "Action", "Racing", "Sports", "Shooting", "Two Player"].map(
    (category) => (
      <button
        key={category}
        onClick={() => setSelectedCategory(category)}
        style={{
          padding: "10px 18px",
          borderRadius: "20px",
          border: "none",
          cursor: "pointer",
          background:
            selectedCategory === category ? "#22c55e" : "#374151",
          color: "white",
        }}
      >
        {category}
      </button>
    )
  )}
</div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredGames.length > 0 ? (
  filteredGames.map((game) => (
    <GameCard key={game.id} game={game} />
  ))
) : (
  <p
    style={{
      color: "white",
      textAlign: "center",
      gridColumn: "1 / -1",
      fontSize: "20px",
    }}
  >
    No games found.
  </p>
)}
      </div>
    </section>
  );
}