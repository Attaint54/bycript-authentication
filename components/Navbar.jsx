"use client";

import { useState } from "react";

export default function Navbar({ onSearch }) {
  const [text, setText] = useState("");

  const handleSearch = () => {
    onSearch(text);
  };

  return (
    <header className="navbar">
      <div className="logo">OLX</div>

      <div className="searchBox">
        <input
          placeholder="Search products..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button onClick={handleSearch}>Search</button>
      </div>

      <button className="sellBtn">+ SELL</button>
    </header>
  );
}