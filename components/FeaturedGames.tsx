import styles from "../styles/FeaturedGames.module.css";
import { games } from "../data/games";
import GameCard from "./GameCard";

export default function FeaturedGames() {
 const featured = games.slice(0, 3);

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>
        ⭐ Featured Games
      </h2>

      <div className={styles.grid}>
        {featured.map((game) => (
  <GameCard key={game.id} game={game} />
))}
      </div>
    </section>
  );
}