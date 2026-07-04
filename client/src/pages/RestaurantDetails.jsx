import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";
import "./RestaurantDetails.css";

const RestaurantDetails = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("Popular");

  useEffect(() => {
    const fetchRestaurantDetails = async () => {
      try {
        setLoading(true);
        const response = await API.get(`/restaurants/${id}`);
        setRestaurant(response.data.data);
        setLoading(false);
      } catch (err) {
        console.error("Error loading restaurant details:", err);
        setError("Restaurant not found or server is offline.");
        setLoading(false);
      }
    };

    fetchRestaurantDetails();
  }, [id]);

  // Mock Menu items - designed to display integration points with Member 3 (Menu Management) & Member 4 (Cart)
  const mockMenuCategories = ["Popular", "Mains", "Sides & Drinks", "Desserts"];
  
  const mockMenuItems = {
    Popular: [
      { id: "m1", name: "Chef's Signature Platter", price: 18.99, description: "A curaged assortment of our finest dishes crafted by our executive chef.", rating: "4.9", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80" },
      { id: "m2", name: "Spicy Garlic Wings", price: 10.49, description: "Crispy chicken wings tossed in rich honey-garlic chili glaze.", rating: "4.7", image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=300&q=80" }
    ],
    Mains: [
      { id: "m3", name: "Supreme Sizzle Combo", price: 21.99, description: "Served with custom herb butter, roasted vegetables, and garlic bread.", rating: "4.8", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80" },
      { id: "m4", name: "Avocado Garden Wrap", price: 12.99, description: "Organic mixed greens, fresh avocados, and house hummus in a spinach tortilla.", rating: "4.5", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=300&q=80" }
    ],
    "Sides & Drinks": [
      { id: "m5", name: "Loaded Cheese Fries", price: 7.99, description: "Crispy skin-on potato wedges smothered in hot cheddar cheese and chives.", rating: "4.6", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=300&q=80" },
      { id: "m6", name: "Tropical Passion Fruit Cooler", price: 4.49, description: "Refreshing fizzy cooler made with organic pulp, lime juice, and mint leaves.", rating: "4.8", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=300&q=80" }
    ],
    Desserts: [
      { id: "m7", name: "Fudge Brownie Overload", price: 8.99, description: "Warm chocolate fudge brownie topped with double vanilla bean gelato.", rating: "4.9", image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=300&q=80" }
    ]
  };

  if (loading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
        <p className="loader-text">Loading restaurant information...</p>
      </div>
    );
  }

  if (error || !restaurant) {
    return (
      <div className="details-error-container container">
        <div className="empty-state">
          <span className="empty-state-icon">⚠️</span>
          <h3 className="empty-state-title">Restaurant Not Found</h3>
          <p className="empty-state-desc">{error || "The requested restaurant does not exist."}</p>
          <Link to="/restaurants" className="btn btn-primary">
            Back to Listing
          </Link>
        </div>
      </div>
    );
  }

  const { name, cuisine, address, rating, delivery_time, image_url, description } = restaurant;

  return (
    <div className="details-page">
      {/* Visual Header Banner */}
      <div className="details-hero" style={{ backgroundImage: `url(${image_url})` }}>
        <div className="details-hero-overlay"></div>
        <div className="details-hero-content container">
          <Link to="/restaurants" className="back-link">
            &larr; Back to all restaurants
          </Link>
          <div className="details-main-info">
            <div className="details-badges">
              <span className="badge badge-cuisine">{cuisine}</span>
              <span className="badge badge-rating">★ {parseFloat(rating).toFixed(1)}</span>
              <span className="badge badge-time">🕒 {delivery_time} mins</span>
            </div>
            <h1 className="details-title">{name}</h1>
            <p className="details-address">📍 {address}</p>
            <p className="details-description">{description}</p>
          </div>
        </div>
      </div>

      {/* Menu / Integration Section */}
      <section className="menu-section container">
        <div className="menu-container-layout">
          {/* Main Menu Feed */}
          <div className="menu-feed">
            <div className="menu-feed-header">
              <h2 className="menu-feed-title">Restaurant Menu</h2>
              <span className="integration-tag">Integrates with Menu Module (Member 3)</span>
            </div>

            {/* Menu Tabs */}
            <div className="menu-tabs">
              {mockMenuCategories.map((cat) => (
                <button
                  key={cat}
                  className={`menu-tab ${activeTab === cat ? "active" : ""}`}
                  onClick={() => setActiveTab(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Menu Items Grid */}
            <div className="menu-items-list">
              {(mockMenuItems[activeTab] || []).map((item) => (
                <div key={item.id} className="menu-item-card">
                  <div className="menu-item-info">
                    <h3 className="menu-item-name">{item.name}</h3>
                    <p className="menu-item-desc">{item.description}</p>
                    <div className="menu-item-meta">
                      <span className="menu-item-price">${item.price.toFixed(2)}</span>
                      <span className="menu-item-rating">⭐ {item.rating}</span>
                    </div>
                  </div>
                  <div className="menu-item-image-wrapper">
                    <img src={item.image} alt={item.name} className="menu-item-img" />
                    {/* Add to Cart button - Designed for Cart Module Integration (Member 4) */}
                    <button 
                      className="add-to-cart-btn" 
                      onClick={() => alert(`[Integration Alert] "${item.name}" will be added to cart using Member 4's Cart Module!`)}
                    >
                      + Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar - Quick info / review integration points */}
          <div className="details-sidebar">
            <div className="sidebar-widget info-widget">
              <h3>Delivery Details</h3>
              <ul className="info-list">
                <li>
                  <span className="info-icon">🕒</span>
                  <div>
                    <strong>Delivery Time</strong>
                    <p>Usually {delivery_time} - {delivery_time + 10} minutes</p>
                  </div>
                </li>
                <li>
                  <span className="info-icon">📍</span>
                  <div>
                    <strong>Address</strong>
                    <p>{address}</p>
                  </div>
                </li>
                <li>
                  <span className="info-icon">💳</span>
                  <div>
                    <strong>Payment Options</strong>
                    <p>Card, Netbanking, Cash (Member 6 Integration)</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="sidebar-widget review-widget">
              <div className="sidebar-widget-header">
                <h3>Reviews & Ratings</h3>
                <span className="integration-tag">Member 9</span>
              </div>
              <div className="sidebar-rating-summary">
                <span className="large-rating">{parseFloat(rating).toFixed(1)}</span>
                <div>
                  <div className="stars">★★★★★</div>
                  <p className="rating-count">Based on 120+ orders</p>
                </div>
              </div>
              <button 
                className="btn btn-secondary w-full"
                onClick={() => alert("[Integration Alert] Review panel opens rating submission using Member 9's Reviews Module!")}
              >
                Write a Review
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RestaurantDetails;
