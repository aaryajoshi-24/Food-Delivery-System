import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import RestaurantCard from "../components/RestaurantCard";
import API from "../services/api";
import "./RestaurantSearch.css";

const RestaurantSearch = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Get query param "q" from URL
  const query = searchParams.get("q") || "";

  useEffect(() => {
    const performSearch = async () => {
      if (!query.trim()) {
        setRestaurants([]);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const response = await API.get(`/restaurants/search?q=${encodeURIComponent(query.trim())}`);
        setRestaurants(response.data.data || []);
        setLoading(false);
      } catch (err) {
        console.error("Search API error:", err);
        setError("Failed to fetch search results. Please check your query or network connection.");
        setLoading(false);
      }
    };

    performSearch();
  }, [query]);

  const handleSearchSubmit = (newQuery) => {
    if (newQuery.trim() === "") {
      setSearchParams({});
    } else {
      setSearchParams({ q: newQuery.trim() });
    }
  };

  return (
    <div className="search-page container">
      {/* Search Header Banner */}
      <div className="search-header-section text-center">
        <h1 className="section-title">Search Restaurants</h1>
        <p className="section-desc">Find your favorite gourmet eats, pizza joints, or dessert bakeries</p>
        
        <div className="search-bar-container">
          <SearchBar 
            onSearch={handleSearchSubmit} 
            placeholder="Search by name, cuisine (e.g. Indian, Italian), or description..." 
            initialValue={query} 
          />
        </div>
      </div>

      {/* Results Section */}
      <div className="search-results-section">
        {query && (
          <div className="search-meta-info">
            <h3>
              {loading 
                ? `Searching for "${query}"...` 
                : `Showing ${restaurants.length} result(s) for "${query}"`
              }
            </h3>
          </div>
        )}

        {loading ? (
          <div className="loader-container">
            <div className="spinner"></div>
            <p className="loader-text">Sifting through kitchen listings...</p>
          </div>
        ) : error ? (
          <div className="error-alert">
            <p>{error}</p>
          </div>
        ) : !query ? (
          <div className="empty-state">
            <span className="empty-state-icon">🔍</span>
            <h3 className="empty-state-title">What are you craving?</h3>
            <p className="empty-state-desc">
              Enter a search keyword above (such as "Sushi", "Pizza", or "Green Bowl") to locate the best kitchens.
            </p>
          </div>
        ) : restaurants.length === 0 ? (
          <div className="empty-state">
            <span className="empty-state-icon">🛸</span>
            <h3 className="empty-state-title">No Results Found</h3>
            <p className="empty-state-desc">
              We couldn't find any restaurants matching "{query}". Try checking your spelling or looking for a broader term!
            </p>
          </div>
        ) : (
          <div className="grid grid-3">
            {restaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RestaurantSearch;
