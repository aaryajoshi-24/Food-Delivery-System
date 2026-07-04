import React from "react";
import { Link } from "react-router-dom";
import "./RestaurantCard.css";

const RestaurantCard = ({ restaurant }) => {
  const { id, name, cuisine, rating, delivery_time, image_url, description } = restaurant;

  return (
    <Link to={`/restaurants/${id}`} className="restaurant-card">
      <div className="restaurant-card-image-container">
        <img 
          src={image_url} 
          alt={name} 
          className="restaurant-card-img" 
          loading="lazy" 
        />
        <div className="restaurant-card-badge rating-badge">
          <span>★</span> {parseFloat(rating).toFixed(1)}
        </div>
      </div>

      <div className="restaurant-card-info">
        <div className="restaurant-card-row-top">
          <span className="restaurant-card-cuisine">{cuisine}</span>
          <span className="restaurant-card-time">🕒 {delivery_time} mins</span>
        </div>

        <h3 className="restaurant-card-name">{name}</h3>
        
        <p className="restaurant-card-desc">
          {description.length > 95 ? `${description.substring(0, 92)}...` : description}
        </p>

        <div className="restaurant-card-action">
          <span className="action-text">Explore Menu</span>
          <span className="action-arrow">→</span>
        </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;
