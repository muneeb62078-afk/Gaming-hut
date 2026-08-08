"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";

 export default function RegisterPage() {
  const router = useRouter();
useEffect(() => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (isLoggedIn === "true") {
    router.push("/profile");
  }
}, [router]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
const [gender, setGender] = useState("");
const [dateOfBirth, setDateOfBirth] = useState("");
const [country, setCountry] = useState("");
const [city, setCity] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
const [message, setMessage] = useState("");
const handleSubmit = (event: React.FormEvent) => {
  event.preventDefault();

  if (!acceptedTerms) {
   setMessage("Please accept the Terms & Conditions before creating an account.");
    return;
  }

  if (password.length < 6) {
    setMessage("Password must be at least 6 characters long.");
    return;
  }

  if (password !== confirmPassword) {
    setMessage("Passwords do not match.");
    return;
  }

const user = {
  name,
  email,
  password,
  gender,
  dateOfBirth,
  country,
  city,
};

localStorage.setItem("user", JSON.stringify(user));

setMessage(`Account created successfully! Welcome ${fullName}`);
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
          Register
        </h1>

        <form onSubmit={handleSubmit}>
            <label
  style={{
    color: "white",
    display: "block",
    marginBottom: "8px",
  }}
>
    
      Full Name
</label>
          <input
  type="text"
  placeholder="Enter your name"
  value={fullName}
onChange={(e) => setFullName(e.target.value)}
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
            <label
  style={{
    color: "white",
    display: "block",
    marginBottom: "8px",
  }}
>
  Email Address
</label>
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
<label
  style={{
    color: "white",
    display: "block",
    marginBottom: "8px",
  }}
>
  Password
</label>
<input
  type="password"
  placeholder="Create a password"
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
<label
  style={{
    color: "white",
    display: "block",
    marginBottom: "8px",
  }}
>
  Confirm Password
</label>

<input
  type="password"
  placeholder="Re-enter your password"
  value={confirmPassword}
  onChange={(e) => setConfirmPassword(e.target.value)}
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
<label
  style={{
    color: "white",
    display: "block",
    marginBottom: "8px",
  }}
>
  Gender (optional)
</label>

<select
  value={gender}
  onChange={(e) => setGender(e.target.value)}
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
>
  <option value="">Select your gender</option>
  <option value="male">Male</option>
  <option value="female">Female</option>
  <option value="non-binary">Non-binary</option>
  <option value="prefer-not-to-say">Prefer not to say</option>
</select>
<label
  style={{
    color: "white",
    display: "block",
    marginBottom: "8px",
  }}
>
  Date of Birth
</label>

<input
  type="date"
  value={dateOfBirth}
  onChange={(e) => setDateOfBirth(e.target.value)}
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
<label
  style={{
    color: "white",
    display: "block",
    marginBottom: "8px",
  }}
>
  Country
</label>

<input
  type="text"
  placeholder="Enter your country"
  value={country}
  onChange={(e) => setCountry(e.target.value)}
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

<label
  style={{
    color: "white",
    display: "block",
    marginBottom: "8px",
  }}
>
  City
</label>

<input
  type="text"
  placeholder="Enter your city"
  value={city}
  onChange={(e) => setCity(e.target.value)}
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
<div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "20px",
  }}
>
<label>
  <input
    type="checkbox"
    id="terms"
    checked={acceptedTerms}
    onChange={(e) => setAcceptedTerms(e.target.checked)}
  />

  {" "}I agree to the{" "}
  <Link href="/terms" style={{ color: "cyan" }}>
    Terms & Conditions
  </Link>
</label>
</div>
{message && (
  <p
    style={{
      color: "cyan",
      marginBottom: "15px",
      textAlign: "center",
    }}
  >
    {message}
  </p>
)}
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
  Create Account
</button>

        </form>

        <p
          style={{
            color: "#d1d5db",
            textAlign: "center",
            marginTop: "20px",
          }}
        >
          Already have an account?{" "}
          <Link
            href="/auth/login"
            style={{
              color: "#22c55e",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}