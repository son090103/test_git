import { useState, useEffect } from "react";
import "./App.css";
import "./index.css";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.documentElement.className = isDark ? "dark" : "";
  }, [isDark]);

  return (
    <div className="App">
      <h1> Dark/Light Mode Toggle</h1>
      <ThemeToggle isDark={isDark} toggleTheme={() => setIsDark(!isDark)} />
    </div>
  );
}

export default App;
