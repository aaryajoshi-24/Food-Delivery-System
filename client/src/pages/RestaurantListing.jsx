import React, { useState, useEffect } from "react";
import RestaurantCard from "../components/RestaurantCard";
import API from "../services/api";
import "./RestaurantListing.css";

const RestaurantListing = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter States
  const [selectedCuisine, setSelectedCuisine] = useState("All");
  const [sortBy, setSortBy] = useState("rating"); // rating, deliveryTime

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        setLoading(true);
        const response = await API.get("/restaurants");
        const data = response.data.data || [];
        setRestaurants(data);
        setFilteredRestaurants(data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching restaurants list:", err);
        setError("Failed to fetch restaurants. Make sure the server and database are running.");
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  // Handle Filtering & Sorting
  useEffect(() => {
    let result = [...restaurants];

    // Filter by Cuisine
    if (selectedCuisine !== "All") {
      result = result.filter(
        (r) => r.cuisine.toLowerCase() === selectedCuisine.toLowerCase()
      );
    }

    // Sort
    if (sortBy === "rating") {
      result.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    } else if (sortBy === "deliveryTime") {
      result.sort((a, b) => a.delivery_time - b.delivery_time);
    }

    setFilteredRestaurants(result);
  }, [selectedCuisine, sortBy, restaurants]);

  // Extract unique cuisines
  const cuisinesList = ["All", ...new Set(restaurants.map((r) => r.cuisine))];

  return (
    <div className="listing-page container">
      <div className="section-header">
        <h1 className="section-title">All Restaurants</h1>
        <p className="section-desc">Discover the finest dining spots available in your area</p>
      </div>

      {/* Filter and Sorting Panel */}
      <div className="filter-panel">
        <div className="filter-group">
          <label className="filter-label">Cuisine Category:</label>
          <div className="cuisine-tabs">
            {cuisinesList.map((cuisine) => (
              <button
                key={cuisine}
                className={`cuisine-tab ${selectedCuisine === cuisine ? "active" : ""}`}
                onClick={() => setSelectedCuisine(cuisine)}
              >
                {cuisine}
              </button>
            ))}
          </div>
        </div>

        <div className="sort-group">
          <label className="filter-label">Sort By:</label>
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="rating">Highest Rated ★</option>
            <option value="deliveryTime">Fastest Delivery 🕒</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loader-container">
          <div className="spinner"></div>
          <p className="loader-text">Loading delicious options...</p>
        </div>
      ) : error ? (
        <div className="error-alert">
          <p>{error}</p>
        </div>
      ) : filteredRestaurants.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state-icon">🍽️</span>
          <h3 className="empty-state-title">No Restaurants Found</h3>
          <p className="empty-state-desc">
            We couldn't find any restaurants matching your selected filters. Try choosing a different cuisine option!
          </p>
          <button className="btn btn-primary" onClick={() => setSelectedCuisine("All")}>
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-3">
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      )}
    </div>
  );
};

export default RestaurantListing;
