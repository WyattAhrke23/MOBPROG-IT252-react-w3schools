import { createContext, useContext, useReducer, useEffect } from "react";

const ThemeContext = createContext();

const reducer = (state, action) =>
  action.type === "TOGGLE"
    ? { mode: state.mode === "light" ? "dark" : "light" }
    : state;

export function ThemeProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { mode: "light" });

  useEffect(() => {
    document.documentElement.dataset.theme = state.mode;
  }, [state.mode]);

  return (
    <ThemeContext.Provider value={{ state, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);