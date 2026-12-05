import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import styles from "./Header.module.css";

export default function Header() {
  const { state, dispatch } = useTheme();
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
      </nav>
      <button onClick={() => dispatch({ type: "TOGGLE" })}>
        {state.mode === "light" ? "🌙 Dark" : "☀️ Light"}
      </button>
    </header>
  );
}