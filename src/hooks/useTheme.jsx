import { useTheme as useThemeContext } from '../contexts/ThemeContext.jsx';

export const useTheme = () => {
  const { darkMode, toggleTheme } = useThemeContext();
  
  return {
    darkMode,
    toggleTheme,
  };
};