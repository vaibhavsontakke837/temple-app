import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { useThemeContext } from "../../context/ThemeContext";

export default function SectionHeader({ title, right, style }) {
  const { theme } = useThemeContext();

  return (
    <View style={[styles.wrap, style]}>
      <View style={styles.left}>
        <Ionicons name="flame" size={18} color={theme.colors.primary} style={styles.icon} />
        <View>
          <Text style={[styles.title, { color: theme.colors.maroon }]}>{title}</Text>
          <View style={styles.underline}>
            <View style={[styles.lineLong, { backgroundColor: theme.colors.gold }]} />
            <View style={[styles.diamond, { backgroundColor: theme.colors.gold }]} />
            <View style={[styles.lineShort, { backgroundColor: theme.colors.gold }]} />
          </View>
        </View>
      </View>
      {right ? <View>{right}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 18,
    marginBottom: 12,
  },
  left: {
    flexDirection: "row",
    alignItems: "flex-start",
    flexShrink: 1,
  },
  icon: {
    marginRight: 8,
    marginTop: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: "800",
  },
  underline: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  lineLong: { width: 36, height: 2, borderRadius: 1 },
  diamond: { width: 6, height: 6, marginHorizontal: 4, transform: [{ rotate: "45deg" }] },
  lineShort: { width: 14, height: 2, borderRadius: 1 },
});
