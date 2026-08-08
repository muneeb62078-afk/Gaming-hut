"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function LoginPage() {
const router = useRouter();
useEffect(() => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (isLoggedIn === "true") {
    router.push("/profile");
  }
}, [router]);
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [message, setMessage] = useState("");
  
const handleLogin = (event: React.FormEvent) => {
  event.preventDefault();

  const savedUser = localStorage.getItem("user");

  if (!savedUser) {
    setMessage("No account found. Please register first.");
    return;
  }

  const user = JSON.parse(savedUser);

  if (user.email === email && user.password === password) {
    
    localStorage.setItem("isLoggedIn", "true");
localStorage.setItem("currentUser", JSON.stringify(user));
    
    setMessage(`Welcome back, ${user.name}!`);

setTimeout(() => {
  router.push("/");
}, 1500);
  } else {
    setMessage("Invalid email or password.");
  }
};

return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#0f172a",
      }}
    >
      <div
        style={{
          background: "#1f2937",
          padding: "40px",
          borderRadius: "16px",
          width: "100%",
          maxWidth: "400px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
        }}
      >
        <h1
          style={{
            color: "white",
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          Login
        </h1>

        <form onSubmit={handleLogin}>
            <p
  style={{
    color: "#d1d5db",
    textAlign: "center",
    marginTop: "20px",
  }}
>
  Don't have an account?{" "}
  <Link
    href="/auth/register"
    style={{
      color: "#22c55e",
      textDecoration: "none",
      fontWeight: "bold",
    }}
  >
    Register
  </Link>
</p>
          <input
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  style={{
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #374151",
    background: "#111827",
    color: "white",
    fontSize: "16px",
    boxSizing: "border-box",
  }}
/>
          <input
  type="password"
  placeholder="Enter your password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  style={{
    width: "100%",
    padding: "12px",
    marginBottom: "20px",
    borderRadius: "8px",
    border: "1px solid #374151",
    background: "#111827",
    color: "white",
    fontSize: "16px",
    boxSizing: "border-box",
  }}
/>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              background: "#22c55e",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Login
          </button>
          {message && (
  <p
    style={{
      color: message.startsWith("Welcome") ? "#22c55e" : "#ef4444",
      textAlign: "center",
      marginTop: "15px",
      fontWeight: "bold",
    }}
  >
    {message}
  </p>
)}
        </form>
      </div>
    </main>
  );
}