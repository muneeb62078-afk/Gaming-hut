"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "../styles/Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
const [isLoggedIn, setIsLoggedIn] = useState(false);
const [userName, setUserName] = useState("");
useEffect(() => {
  const loggedIn = localStorage.getItem("isLoggedIn");
  const currentUser = localStorage.getItem("currentUser");

  if (loggedIn === "true" && currentUser) {
    const user = JSON.parse(currentUser);
    setIsLoggedIn(true);
    setUserName(user.name);
  }
}, []);

const handleLogout = () => {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("currentUser");

  setIsLoggedIn(false);
  setUserName("");

  window.location.href = "/";
};
  return (
    <nav className={styles.navbar}>
      <h2 className={styles.logo}>
        🎮 Gaming Hut
      </h2>

<button
  className={styles.menuButton}
  onClick={() => setMenuOpen(!menuOpen)}
  aria-label="Toggle menu"
>
  {menuOpen ? "✕" : "☰"}
</button>
      <div
  className={`${styles.navLinks} ${
    menuOpen ? styles.navLinksOpen : ""
  }`}
>
        <Link
  href="/"
  className={`${styles.link} ${
    pathname === "/" ? styles.active : ""
  }`}
>
  Home
</Link>

       <Link href="/single-player" className={styles.link}>
  Single Player
</Link>

        <a href="#" className={styles.link}>
          Two Player
        </a>

        <Link
  href="/games"
  className={`${styles.link} ${
    pathname === "/games" ? styles.active : ""
  }`}
>
  Games
</Link>

        {isLoggedIn ? (
  <>
  <Link
  href="/recent"
  className={`${styles.link} ${
    pathname === "/recent" ? styles.active : ""
  }`}
>
  Recent
</Link>
    <Link href="/profile" className={styles.link}>
      👤 Profile
    </Link>

    <span className={styles.link}>
      👋 {userName}
    </span>

    <button
      onClick={handleLogout}
      className={styles.link}
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        color: "inherit",
      }}
    >
      Logout
    </button>
  </>
) : (
  <>
    <Link href="/auth/login" className={styles.link}>
      Login
    </Link>

    <Link href="/auth/register" className={styles.link}>
      Register
    </Link>

  </>
)}
      </div>
    </nav>
  );
}