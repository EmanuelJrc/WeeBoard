import React from "react";
import ThemeSelector from "./ThemeSelector";

export default function Sidebar({ favoritesCount, totalSounds }) {
  return (
    <div className="sidebar">
      <div className="logo">
        <i className="fas fa-gamepad"></i>
        <h2>WeeBoard</h2>
      </div>

      <ThemeSelector />

      <div className="category-filter">
        <h3>
          <i className="fas fa-filter"></i> Categories
        </h3>

        <div className="categories">
          <button className="category-btn active">All</button>
          <button className="category-btn">Voice</button>
          <button className="category-btn">Attack</button>
          <button className="category-btn">Comedy</button>
        </div>
      </div>

      <div className="quick-stats">
        <h3>
          <i className="fas fa-chart-line"></i> Stats
        </h3>

        <div className="stats">
          <div className="stat">
            <span className="stat-value">{totalSounds}</span>
            <span className="stat-label">Sounds</span>
          </div>

          <div className="stat">
            <span className="stat-value">{favoritesCount}</span>
            <span className="stat-label">Favorites</span>
          </div>
        </div>
      </div>
    </div>
  );
}
