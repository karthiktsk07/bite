import React from "react";
import RestaurantCard from "./RestaurantCard";

function Restaurants() {
  return (
    <section>
      <h2>Featured Restaurants</h2>

      <div className="card-grid">
        <RestaurantCard
          image="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
          name="Green Bowl"
          tags="Healthy • Vegan • Salads"
        />

        <RestaurantCard
          image="https://images.unsplash.com/photo-1512621776951-a57141f2eefd"
          name="Fresh Bites"
          tags="Organic • Smoothies • Wraps"
        />

        <RestaurantCard
          image="https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
          name="Eco Meals"
          tags="Rice Bowls • Healthy • Eco"
        />
      </div>
    </section>
  );
}

export default Restaurants;