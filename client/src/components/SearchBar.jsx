import React, { useState, useEffect } from "react";
import "./SearchBar.css";

const SearchBar = ({ onSearch, placeholder = "Search for restaurants, cuisines...", initialValue = "" }) => {
  const [query, setQuery] = useState(initialValue);

  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(query.trim());
    }
  };

  const handleClear = () => {
    setQuery("");
    if (onSearch) {
      onSearch("");
    }
  };

  return (
    <form className="search-bar-form" onSubmit={handleSubmit}>
      <div className="search-bar-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="search-input"
        />
        {query && (
          <button type="button" className="clear-btn" onClick={handleClear} title="Clear search">
            ✕
          </button>
        )}
        <button type="submit" className="search-submit-btn">
          Search
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
