"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "../styles/GameCard.module.css";

type Game = {
  id: number;
  title: string;
  slug: string;
  category: string;
  image: string;
  description: string;
  rating: string;
  trending?: boolean;
};

type GameCardProps = {
  game: Game;
};

export default function GameCard({ game }: GameCardProps) {
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(`favorite-${game.id}`);

    if (saved === "true") {
      setFavorite(true);
    }
  }, [game.id]);

  useEffect(() => {
    localStorage.setItem(`favorite-${game.id}`, favorite.toString());
  }, [favorite, game.id]);

  return (
    <div className={styles.card}>
      {/* Favorite Button */}
      <button
        className={styles.favoriteButton}
        onClick={() => setFavorite(!favorite)}
      >
        {favorite ? "❤️" : "🤍"}
      </button>

      {/* Trending Badge */}
      {game.trending && (
        <span className={styles.badge}>🔥 Trending</span>
      )}

      {/* Game Image */}
      <Image
        src={game.image}
        alt={game.title}
        width={300}
        height={180}
        className={styles.image}
      />

      {/* Title */}
      <h3>{game.title}</h3>

      {/* Free Label */}
      <p className={styles.free}>🆓 Free to Play</p>

      {/* Rating */}
      <p className={styles.rating}>{game.rating}</p>

      {/* Category */}
     <p className={styles.description}>
  {game.description}
</p> 

     <p className={styles.category}>{game.category}</p>

      {/* Play Button */}
      <Link href={`/games/${game.slug}`}>
        <button className={styles.playButton}>
          ▶ Play
        </button>
      </Link>
    </div>
  );
}