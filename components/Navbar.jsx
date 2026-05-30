"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <nav className="bg-blue-600 text-white px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">
        🌍 World Explorer
      </h1>

      <div className="flex items-center gap-6">
        <Link href="/">Home</Link>
        <Link href="/countries">Countries</Link>
        <Link href="/search">Search</Link>
        <Link href="/about">About</Link>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-blue-600 text-black px-3 py-2 rounded"
        >
          {darkMode ? "☀️ " : "🌙 "}
        </button>
      </div>
    </nav>
  );
}