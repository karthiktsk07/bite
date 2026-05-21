import React from "react";

function RestaurantCard({ image, name, tags }) {
  return (
    <div className="restaurant-card">
      <img
        src={image}
        alt={name}
        className="food-image"
      />

      <div className="card-content">
        <h3>{name}</h3>

        <p className="tags">{tags}</p>

        <div className="eco-tag">
          Eco-Friendly Packaging
        </div>

        <button className="order-btn">
          Order Now
        </button>
      </div>
    </div>
  );
}

export default RestaurantCard;