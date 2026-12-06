import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { useThemeContext } from "../../context/ThemeContext";

export default function HighlightCard({ icon, title, onPress }) {
  const { theme } = useThemeContext();

  return (
    <TouchableOpacity
      style={[
        styles.card,
        { backgroundColor: theme.colors.card, borderColor: theme.colors.border, shadowColor: theme.colors.shadow },
      ]}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <LinearGradient
        colors={theme.colors.highlightGradient}
        style={[styles.iconContainer, { borderColor: theme.colors.goldLight }]}
      >
        <Ionicons name={icon} size={26} color={theme.colors.primary} />
      </LinearGradient>
      <Text numberOfLines={2} style={[styles.title, { color: theme.colors.text }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "23%",
    paddingVertical: 12,
    paddingHorizontal: 4,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: "center",
    marginBottom: 12,
    elevation: 3,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  title: {
    fontSize: 12,
    fontWeight: "700",
    textAlign: "center",
  },
});
