import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Animated, AppState, StyleSheet, Text, View } from "react-native";
import { useThemeContext } from "../../context/ThemeContext";
import { getSuvicharForDate } from "../../data/suvichar";

function todayKey() {
  const n = new Date();
  return `${n.getFullYear()}-${n.getMonth()}-${n.getDate()}`;
}

// highlightKey: change it (e.g. when opened from a notification) to make the card glow.
export default function DailyThoughtCard({ onLayout, highlightKey }) {
  const { t, i18n } = useTranslation();
  const { theme } = useThemeContext();
  const c = theme.colors;
  const glow = useRef(new Animated.Value(0)).current;

  // Re-check the date when the app returns to the foreground, so the card
  // moves to the next suvichar after midnight.
  // Stored as a "y-m-d" day key (not a date string: Hermes cannot parse those).
  const [dayKey, setDayKey] = useState(todayKey);
  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") setDayKey(todayKey());
    });
    return () => sub.remove();
  }, []);

  useEffect(() => {
    if (!highlightKey) return;
    glow.setValue(0);
    Animated.sequence([
      Animated.delay(400),
      Animated.timing(glow, { toValue: 1, duration: 450, useNativeDriver: false }),
      Animated.timing(glow, { toValue: 0, duration: 450, useNativeDriver: false }),
      Animated.timing(glow, { toValue: 1, duration: 450, useNativeDriver: false }),
      Animated.timing(glow, { toValue: 0, duration: 900, useNativeDriver: false }),
    ]).start();
  }, [highlightKey, glow]);

  const [y, m, d] = dayKey.split("-").map(Number);
  const s = getSuvicharForDate(new Date(y, m, d), i18n.language);

  const borderColor = glow.interpolate({ inputRange: [0, 1], outputRange: [c.gold, c.primary] });
  const borderWidth = glow.interpolate({ inputRange: [0, 1], outputRange: [1.5, 3] });

  return (
    <Animated.View
      onLayout={onLayout}
      style={[styles.card, { backgroundColor: c.cardAlt, borderColor, borderWidth, shadowColor: c.shadow }]}
    >
      <View style={[styles.inner, { borderColor: c.goldLight }]}>
        <View style={styles.titleRow}>
          <Ionicons name="sunny" size={18} color={c.primary} />
          <Text style={[styles.title, { color: c.maroon }]}>॥ {t("dailyThought")} ॥</Text>
          <Ionicons name="sunny" size={18} color={c.primary} />
        </View>

        <Text style={[styles.quoteMark, { color: c.gold }]}>“</Text>
        <Text style={[styles.quote, { color: c.text }]}>{s.text}</Text>

        {!!s.meaning && (
          <Text style={[styles.meaning, { color: c.textSecondary }]}>{s.meaning}</Text>
        )}

        <Text style={[styles.author, { color: c.primaryDark }]}>— {s.author}</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 8,
    borderRadius: 18,
    padding: 5,
    elevation: 3,
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  inner: {
    borderRadius: 14,
    borderWidth: 1,
    borderStyle: "dashed",
    paddingVertical: 16,
    paddingHorizontal: 18,
    alignItems: "center",
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: "800",
  },
  quoteMark: {
    fontSize: 40,
    lineHeight: 40,
    fontWeight: "800",
    marginTop: 6,
    marginBottom: -8,
  },
  quote: {
    fontSize: 16,
    lineHeight: 28,
    fontWeight: "600",
    textAlign: "center",
  },
  meaning: {
    fontSize: 14,
    lineHeight: 21,
    fontStyle: "italic",
    textAlign: "center",
    marginTop: 8,
  },
  author: {
    fontSize: 13,
    fontWeight: "700",
    marginTop: 10,
  },
});
