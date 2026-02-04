  import React from "react";
  import { useTheme } from "../context/ThemeContext";

  export default function Navbar() {
    const { theme, toggleTheme } = useTheme();

    return (
      <nav
        style={{
          padding: "10px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: theme === "light" ? "#e2e8f0" : "#1e293b",
          color: theme === "light" ? "black" : "white",
        }}
      >
        <h1>Theme Toggler</h1>
        <button
          onClick={toggleTheme}
          style={{
            padding: "5px 10px",
            borderRadius: "5px",
            border: "none",
            cursor: "pointer",
            backgroundColor: theme === "light" ? "#2563eb" : "#facc15",
            color: theme === "light" ? "white" : "black",
          }}
        >
          Switch to {theme === "light" ? "Dark" : "Light"} Mode
        </button>
      </nav>
    );
  }
