"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HomeSearch() {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    if (search.trim()) {
      router.push(`/games?search=${encodeURIComponent(search)}`);
    } else {
      router.push("/games");
    }
  };

  return (
    <section
      style={{
        padding: "40px",
        textAlign: "center",
        background: "#111827",
      }}
    >
      <input
        type="text"
        placeholder="🔍 Search your favorite game..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "500px",
          maxWidth: "90%",
          padding: "15px",
          fontSize: "18px",
          borderRadius: "10px",
          border: "2px solid #22c55e",
          outline: "none",
        }}
      />

      <br />
      <br />

      <button
        onClick={handleSearch}
        style={{
          background: "#22c55e",
          color: "white",
          border: "none",
          padding: "12px 35px",
          borderRadius: "10px",
          fontSize: "18px",
          cursor: "pointer",
        }}
      >
        🔍 Search
      </button>
    </section>
  );
}