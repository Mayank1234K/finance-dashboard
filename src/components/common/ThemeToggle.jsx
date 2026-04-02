import { useFinance } from "../../context/FinanceContext";

export default function ThemeToggle() {
  const { state, dispatch } = useFinance();

  const toggleTheme = () => {
    dispatch({
      type: "SET_THEME",
      payload: state.theme === "dark" ? "light" : "dark"
    });
  };

  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      {state.theme === "dark" ? "☀ Light" : "🌙 Dark"}
    </button>
  );
}