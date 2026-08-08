"use client";

import { useSearchParams } from "next/navigation";
import { games } from "../../data/games";
import { useState, useEffect, useRef, Suspense } from "react";

function PlayGameContent() {
  const [loading, setLoading] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const searchParams = useSearchParams();
  const enterFullscreen = () => {
    
  if (iframeRef.current) {
    iframeRef.current.requestFullscreen();
  }
};

const slug = searchParams.get("slug");

const game = games.find((g) => g.slug === slug);
 const shareGame = async () => {
    if (!game) return;

    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: game.title,
          text: game.description,
          url,
        });
      } catch (error) {
        console.log("Share cancelled");
      }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        alert("🔗 Game link copied to clipboard!");
      } catch (error) {
        alert("Unable to copy link.");
      }
    }
  };
useEffect(() => {
  if (!game) return;

  const recent = JSON.parse(
    localStorage.getItem("recentGames") || "[]"
  );

  const updated = [
    game,
    ...recent.filter((g: any) => g.id !== game.id),
  ].slice(0, 10);

  localStorage.setItem(
    "recentGames",
    JSON.stringify(updated)
  );
}, [game]);
  return (
    <main
      style={{
        background: "#0f172a",
        color: "white",
        minHeight: "100vh",
        textAlign: "center",
        padding: "40px",
      }}
    >
      <h1> {game?.title}</h1>

      <p>{game?.description}</p>
{loading && (
  <div
    style={{
      background: "#1f2937",
      padding: "20px",
      borderRadius: "12px",
      marginTop: "20px",
      marginBottom: "20px",
    }}
  >
    <h2>⏳ Loading Game...</h2>
    <p>Please wait while the game starts.</p>
  </div>
)}
      <div
  style={{
    background: "#1f2937",
    padding: "20px",
    borderRadius: "12px",
    marginTop: "20px",
    textAlign: "left",
  }}
>
  <h2>🎮 {game?.title}</h2>

  <p>{game?.description}</p>

  <p>
    ⭐ Rating: {game?.rating}
  </p>

  <p>
    🎮 Category: {game?.category}
  </p>
</div>
<div
  style={{
    display: "flex",
    gap: "10px",
    marginTop: "20px",
    marginBottom: "20px",
    flexWrap: "wrap",
  }}
>
  <button
  onClick={enterFullscreen}
  style={{
    padding: "10px 16px",
    background: "#22c55e",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  }}
>
  🖥️ Fullscreen
</button>

  <button
    style={{
      padding: "10px 16px",
      background: "#ef4444",
      color: "white",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
    }}
  >
    ❤️ Favorite
  </button>

<button
  onClick={shareGame}
  style={{
    padding: "10px 16px",
    background: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  }}
>
  🔗 Share
</button>
</div>
      <iframe
  ref={iframeRef}
       src={game?.gameUrl}
        width="100%"
        height="700"
        onLoad={() => setLoading(false)}
        style={{
          border: "none",
          borderRadius: "12px",
          marginTop: "20px",
        }}
        title="Game"
      ></iframe>
    </main>
  );
}

export default function PlayGame() {
  return (
    <Suspense fallback={<div style={{ color: "white", padding: "40px", textAlign: "center" }}>Loading page...</div>}>
      <PlayGameContent />
    </Suspense>
  );
}