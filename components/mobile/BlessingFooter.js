import { useTranslation } from "react-i18next";
import { Image, StyleSheet, Text, View } from "react-native";
import { useThemeContext } from "../../context/ThemeContext";

function Ornament({ color }) {
  return (
    <View style={styles.ornament}>
      <Text style={[styles.star, { color }]}>✦</Text>
      <View style={[styles.line, { backgroundColor: color }]} />
      <View style={[styles.diamond, { backgroundColor: color }]} />
      <View style={[styles.line, { backgroundColor: color }]} />
      <Text style={[styles.star, { color }]}>✦</Text>
    </View>
  );
}

export default function BlessingFooter() {
  const { t } = useTranslation();
  const { theme } = useThemeContext();
  const c = theme.colors;

  return (
    <View style={styles.wrap}>
      <Ornament color={c.gold} />

      <View style={[styles.ring, { borderColor: c.gold, shadowColor: c.shadow }]}>
        <Image source={require("../../assets/gallery/6.jpg")} style={styles.photo} />
      </View>

      <Text style={[styles.title, { color: c.maroon }]}>{t("blessingFooter")}</Text>
      <Text style={[styles.sub, { color: c.textSecondary }]}>{t("blessingFooterSub")}</Text>

      <Ornament color={c.gold} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    marginTop: 28,
    marginBottom: 8,
  },
  ornament: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 12,
  },
  star: { fontSize: 12 },
  line: { width: 60, height: 1.5, marginHorizontal: 6 },
  diamond: { width: 8, height: 8, transform: [{ rotate: "45deg" }] },
  ring: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    padding: 3,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  photo: {
    width: 84,
    height: 84,
    borderRadius: 42,
  },
  title: {
    fontSize: 17,
    fontWeight: "800",
    textAlign: "center",
    marginTop: 12,
  },
  sub: {
    fontSize: 13,
    fontWeight: "500",
    textAlign: "center",
    marginTop: 4,
  },
});
