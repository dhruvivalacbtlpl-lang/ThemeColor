import React from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import Navbar from "./components/Navbar";

function Content() {
  const { theme } = useTheme();

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        backgroundColor: theme === "light" ? "#f8fafc" : "#0f172a",
     
      }}
    >
     
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Navbar />
      <Content />
    </ThemeProvider>
  );
}
