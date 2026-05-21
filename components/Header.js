import React from "react";

function Header({ username, cartCount }) {
  return (
    <header className="main-header">
      <h1>BiteGreen Delivery</h1>

      <nav className="nav-bar">
        <span className="nav-link">Home</span>
        <span className="nav-link">Group Orders</span>
        <span className="nav-link">Welcome, {username}</span>

        <div className="cart-badge">
          🛒 Cart ({cartCount})
        </div>
      </nav>
    </header>
  );
}

export default Header;