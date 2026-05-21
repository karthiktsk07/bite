import React, { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import LoginPage from "./components/LoginPage";
import EcoTracker from "./components/EcoTracker";
import GroupOrders from "./components/GroupOrders";
import Restaurants from "./components/Restaurants";
import Footer from "./components/Footer";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");

  const handleLogin = (user) => {
    setUsername(user);
    setIsLoggedIn(true);
  };

  return (
    <div>
      {isLoggedIn ? (
        <div className="app-container">
          <Header username={username} cartCount={0} />

          <main className="dashboard">
            <EcoTracker />
            <GroupOrders />
            <Restaurants />
          </main>

          <Footer />
        </div>
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;