"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function RecentPage() {
  const [recentGames, setRecentGames] = useState<any[]>([]);

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("recentGames") || "[]"
    );

    setRecentGames(saved);
  }, []);

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "40px",
      }}
    >
      <h1>🕒 Recently Played</h1>

      {recentGames.length === 0 ? (
        <p>No games played yet.</p>
      ) : (
        recentGames.map((game) => (
          <div
            key={game.id}
            style={{
              background: "#1f2937",
              padding: "20px",
              marginTop: "20px",
              borderRadius: "12px",
            }}
          >
            <h2>{game.title}</h2>

            <p>{game.description}</p>

            <p>⭐ {game.rating}</p>

            <Link
              href={`/games/${game.slug}`}
              style={{
                color: "#22c55e",
                textDecoration: "none",
                fontWeight: "bold",
              }}
            >
              ▶ Play Again
            </Link>
          </div>
        ))
      )}
    </main>
  );
}