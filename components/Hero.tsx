import styles from "../styles/Hero.module.css";

export default function Hero() {
  return (
    <div className={styles.hero}>
      <h1 className={styles.title}>
  🎮 Welcome to Gaming Hut
</h1>
      <p className={styles.description}>
  Play the best browser games for free!
</p>
    </div>
  );
}