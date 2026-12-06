import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, View } from "react-native";
import { useThemeContext } from "../../context/ThemeContext";

export default function TimingCard() {
  const { t } = useTranslation();
  const { theme } = useThemeContext();
  const c = theme.colors;

  const Slot = ({ icon, label, time }) => (
    <View style={styles.slot}>
      <View style={[styles.iconWrap, { backgroundColor: c.cardAlt, borderColor: c.goldLight }]}>
        <Ionicons name={icon} size={22} color={c.primary} />
      </View>
      <Text style={[styles.label, { color: c.textSecondary }]}>{label}</Text>
      <Text style={[styles.time, { color: c.maroon }]}>{time}</Text>
    </View>
  );

  return (
    <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border, shadowColor: c.shadow }]}>
      <View style={[styles.topBar, { backgroundColor: c.primary }]} />
      <View style={styles.row}>
        <Slot icon="sunny" label={t("openTime")} time="6:00 AM" />
        <View style={[styles.divider, { backgroundColor: c.border }]} />
        <Slot icon="moon" label={t("closeTime")} time="9:00 PM" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
    elevation: 4,
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  topBar: { height: 4 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
  },
  slot: {
    flex: 1,
    alignItems: "center",
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
  },
  time: {
    fontSize: 18,
    fontWeight: "800",
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: 60,
  },
});
