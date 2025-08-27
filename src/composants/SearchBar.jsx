import React from "react";
import "./SearchBar.css";

function SearchBar({ setQuery }) {
  return (
    <input
      type="text"
      placeholder="🔎 Search photos..."
      className="search-bar"
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}

export default SearchBar;

