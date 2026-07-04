import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import RestaurantCard from "../components/RestaurantCard";
import API from "../services/api";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();
  const [featuredRestaurants, setFeaturedRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        setLoading(true);
        const response = await API.get("/restaurants");
        // Get top 3 rated restaurants
        const sorted = (response.data.data || []).slice(0, 3);
        setFeaturedRestaurants(sorted);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching featured restaurants:", err);
        setError("Failed to load featured restaurants");
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  const handleSearchSubmit = (searchTerm) => {
    if (searchTerm) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  };

  const handleCuisineClick = (cuisineName) => {
    navigate(`/search?q=${encodeURIComponent(cuisineName)}`);
  };

  const cuisines = [
    { name: "Italian", emoji: "🍕" },
    { name: "American", emoji: "🍔" },
    { name: "Japanese", emoji: "🍣" },
    { name: "Indian", emoji: "🍛" },
    { name: "Mexican", emoji: "🌮" },
    { name: "Healthy", emoji: "🥗" },
    { name: "Desserts", emoji: "🍰" },
    { name: "Seafood", emoji: "🦞" },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content container">
          <h1 className="hero-title">
            Craving Something <span className="highlight-text">Delicious?</span>
          </h1>
          <p className="hero-subtitle">
            Order your favorite dishes from top-rated restaurants and get them delivered fresh and hot in minutes.
          </p>
          <div className="hero-search-container">
            <SearchBar onSearch={handleSearchSubmit} placeholder="Search for restaurant name, cuisine type, or dish..." />
          </div>
        </div>
      </section>

      {/* Cuisines Grid */}
      <section className="cuisines-section container">
        <div className="section-header text-center">
          <h2 className="section-title">Browse by Cuisine</h2>
          <p className="section-desc">Find your favorite flavors instantly</p>
        </div>
        <div className="cuisines-grid">
          {cuisines.map((cuisine) => (
            <button
              key={cuisine.name}
              className="cuisine-card"
              onClick={() => handleCuisineClick(cuisine.name)}
            >
              <span className="cuisine-emoji">{cuisine.emoji}</span>
              <span className="cuisine-name">{cuisine.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Top Rated Restaurants Preview */}
      <section className="featured-section container">
        <div className="section-header flex-between">
          <div>
            <h2 className="section-title">Popular Near You</h2>
            <p className="section-desc">Highly rated local spots loved by foodies</p>
          </div>
          <button 
            className="btn btn-secondary" 
            onClick={() => navigate("/restaurants")}
          >
            See All Restaurants
          </button>
        </div>

        {loading ? (
          <div className="loader-container">
            <div className="spinner"></div>
            <p className="loader-text">Finding premium spots...</p>
          </div>
        ) : error ? (
          <div className="error-alert">
            <p>{error}</p>
          </div>
        ) : (
          <div className="grid grid-3">
            {featuredRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </section>

      {/* How it Works / Teammates Showcase */}
      <section className="features-showcase container">
        <div className="section-header text-center">
          <h2 className="section-title">Why Order from EpicEats?</h2>
        </div>
        <div className="features-grid">
          <div className="feature-item">
            <span className="feature-icon">🛡️</span>
            <h3>Easy Authentication</h3>
            <p>Sign up securely with Member 1's Authentication module for instant profile settings.</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🥢</span>
            <h3>Rich Menus</h3>
            <p>Explore thousands of dishes categorized by Member 3's Menu Management module.</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">⚡</span>
            <h3>Live Order Tracking</h3>
            <p>Track your orders in real-time from prep to door with Member 7's Live Tracking system.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
