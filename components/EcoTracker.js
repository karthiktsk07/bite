import React from "react";

function EcoTracker() {
  return (
    <section className="eco-tracker-section">
      <h2>Your Eco-Impact Dashboard</h2>

      <p>
        You've saved <strong>2.4kg of CO2</strong> this week
        by choosing eco-friendly deliveries.
      </p>

      <div className="progress-bar-container">
        <div className="progress-bar-fill"></div>
      </div>

      <p className="points-text">
        🌱 Green Points: 320
      </p>
    </section>
  );
}

export default EcoTracker;