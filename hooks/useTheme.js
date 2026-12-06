import { useThemeContext } from '../context/ThemeContext';
import { lightColors } from '../styles/theme';

export const useTheme = () => {
  const context = useThemeContext();
  if (!context) {
    return { theme: { colors: lightColors }, mode: 'light', toggleTheme: () => {} };
  }
  return context;
};
