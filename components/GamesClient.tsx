"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { games } from "../data/games";
import SearchBar from "./SearchBar";
import GameGrid from "./GameGrid";
import CategoryFilter from "./CategoryFilter";
export default function GamesClient() {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState("");
const [selectedCategory, setSelectedCategory] = useState("All");
  useEffect(() => {
    const query = searchParams.get("search");

    if (query) {
      setSearch(query);
    }
  }, [searchParams]);

  const filteredGames = games.filter((game) => {
  const matchesSearch = game.title
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesCategory =
    selectedCategory === "All" ||
    game.category === selectedCategory;

  return matchesSearch && matchesCategory;
});

  return (
    <>
    <div
  style={{
    textAlign: "center",
    marginBottom: "50px",
    paddingTop: "40px",
  }}
>
  <h1
    style={{
      fontSize: "55px",
      color: "white",
      marginBottom: "15px",
    }}
  >
    🎮 All Games
  </h1>

  <p
    style={{
      fontSize: "22px",
      color: "#d1d5db",
    }}
  >
    Discover hundreds of exciting browser games.
  </p>
</div>
      <SearchBar search={search} setSearch={setSearch} />
<CategoryFilter
  selected={selectedCategory}
  setSelected={setSelectedCategory}
/>
<p
  style={{
    textAlign: "center",
    color: "#d1d5db",
    marginBottom: "30px",
    fontSize: "18px",
  }}
>
  Showing {filteredGames.length} of {games.length} games
</p>
      <p
        style={{
          color: "white",
          textAlign: "center",
          marginBottom: "20px",
        }}
      >
        Current search: {search}
      </p>

      {filteredGames.length > 0 ? (
  <GameGrid games={filteredGames} />
) : (
  <div
    style={{
      textAlign: "center",
      color: "white",
      marginTop: "60px",
    }}
  >
    <h2>😢 No games found</h2>

    <p>Try searching for another game.</p>
  </div>
)}
    </>
  );
}