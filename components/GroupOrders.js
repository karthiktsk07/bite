import React from "react";

function GroupOrders() {
  return (
    <section>
      <h2>Group Orders</h2>

      <p className="section-subtitle">
        Join nearby group orders and save delivery costs.
      </p>

      <ul className="group-list">
        <li className="group-item">
          <span>Office Lunch Squad</span>
          <button className="join-btn">
            Join
          </button>
        </li>

        <li className="group-item">
          <span>College Friends Combo</span>
          <button className="join-btn">
            Join
          </button>
        </li>
      </ul>
    </section>
  );
}

export default GroupOrders;