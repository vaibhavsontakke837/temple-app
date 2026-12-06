// Single source of truth for the app's devotional colour palette.
// Saffron (kesari), kumkum maroon, temple gold and warm ivory.

export const lightColors = {
  primary: "#E8650A", // kesari / saffron
  primaryDark: "#B8430A",
  secondary: "#F59E0B", // marigold
  maroon: "#7A1F1F", // kumkum
  gold: "#C9952B", // temple gold
  goldLight: "#F3D98B",
  cream: "#FFF7EA", // screen background (ivory)
  background: "#FFF7EA",
  card: "#FFFFFF",
  cardAlt: "#FFF1DA", // soft saffron tint for nested sections
  text: "#3B2314", // deep sandalwood brown
  textSecondary: "#7A5C48",
  border: "#F0DDBF",
  white: "#FFFFFF",
  onPrimary: "#FFFFFF",
  shadow: "#8A4B12",
  headerGradient: ["#F57C00", "#E8650A", "#B8430A"],
  drawerGradient: ["#F57C00", "#C2410C", "#7A1F1F"],
  highlightGradient: ["#FFE7C2", "#FFD199"],
};

export const darkColors = {
  primary: "#FF9F43",
  primaryDark: "#E8650A",
  secondary: "#FBBF24",
  maroon: "#C0504D",
  gold: "#E2B95A",
  goldLight: "#6B5222",
  cream: "#17100B",
  background: "#17100B",
  card: "#241912",
  cardAlt: "#2E2017",
  text: "#F8EBDD",
  textSecondary: "#C9B29E",
  border: "#3E2C1F",
  white: "#FFFFFF",
  onPrimary: "#FFFFFF",
  shadow: "#000000",
  headerGradient: ["#8A2F0B", "#6E1F12", "#4A1410"],
  drawerGradient: ["#8A2F0B", "#5E1A14", "#2A120C"],
  highlightGradient: ["#3A2616", "#2E1E12"],
};

// Static (light) theme, kept for files that style outside React context.
export const theme = {
  colors: {
    ...lightColors,
    deep: lightColors.text,
    glass: "rgba(255,255,255,0.55)",
  },
  fonts: {
    marathi: "Noto Sans Devanagari",
    english: "System",
  },
  spacing: { xs: 6, sm: 12, md: 18, lg: 24, xl: 32 },
  radii: { sm: 10, md: 16, lg: 22 },
  typography: {
    h1: 22, h2: 18, body: 15, small: 13,
  },
  shadow: {
    soft: {
      elevation: 4,
      shadowColor: lightColors.shadow,
      shadowOpacity: 0.12,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 4 },
    },
  },
};

export const cardShadow = theme.shadow.soft;
