import React from "react";

export default function ThemeSelector() {
  const changeTheme = (theme) => {
    const root = document.documentElement;

    const themes = {
      sakura: ["#ff6b9d", "#ff8fab"],
      cyber: ["#00ff9d", "#00b8ff"],
      kawaii: ["#ffd166", "#ff9e6d"],
    };

    root.style.setProperty("--primary-color", themes[theme][0]);
    root.style.setProperty("--secondary-color", themes[theme][1]);

    document
      .querySelectorAll(".theme-btn")
      .forEach((b) => b.classList.remove("active"));
    document.querySelector(`[data-theme="${theme}"]`).classList.add("active");
  };

  return (
    <div className="theme-selector">
      <h3>
        <i className="fas fa-palette"></i> Theme
      </h3>

      <div className="theme-options">
        <button
          className="theme-btn active"
          data-theme="sakura"
          onClick={() => changeTheme("sakura")}
        >
          <div className="theme-preview sakura"></div>
          <span>Sakura</span>
        </button>

        <button
          className="theme-btn"
          data-theme="cyber"
          onClick={() => changeTheme("cyber")}
        >
          <div className="theme-preview cyber"></div>
          <span>Cyber</span>
        </button>

        <button
          className="theme-btn"
          data-theme="kawaii"
          onClick={() => changeTheme("kawaii")}
        >
          <div className="theme-preview kawaii"></div>
          <span>Kawaii</span>
        </button>
      </div>
    </div>
  );
}
