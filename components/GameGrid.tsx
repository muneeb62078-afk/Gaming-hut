import GameCard from "./GameCard";

type Game = {
  id: number;
  title: string;
  slug: string;
  category: string;
  image: string;
  rating: string;
};

export default function GameGrid({ games }: { games: Game[] }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "25px",
      }}
    >
      {games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  );
}