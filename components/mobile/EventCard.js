import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { useThemeContext } from "../../context/ThemeContext";

export default function EventCard({ date, title, desc, isTopEvent = false, isAdvertisement = false }) {
  const { theme } = useThemeContext();
  const c = theme.colors;
  const waveAnim = useRef(new Animated.Value(0)).current;
  const textColorAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isTopEvent) {
      const wave = Animated.loop(
        Animated.timing(waveAnim, { toValue: 1, duration: 2000, useNativeDriver: false })
      );
      wave.start();
      return () => wave.stop();
    }
  }, [isTopEvent, waveAnim]);

  useEffect(() => {
    if (isAdvertisement) {
      const textAnim = Animated.loop(
        Animated.timing(textColorAnim, { toValue: 1, duration: 2400, useNativeDriver: false })
      );
      textAnim.start();
      return () => textAnim.stop();
    }
  }, [isAdvertisement, textColorAnim]);

  const borderColor = waveAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [c.primary, c.gold, c.primary],
  });

  const titleColor = textColorAnim.interpolate({
    inputRange: [0, 0.33, 0.66, 1],
    outputRange: [c.maroon, c.primary, c.gold, c.maroon],
  });

  return (
    <Animated.View
      style={[
        styles.card,
        {
          backgroundColor: c.card,
          shadowColor: c.shadow,
          borderWidth: isTopEvent ? 2 : 1,
          borderColor: isTopEvent ? borderColor : c.border,
        },
      ]}
    >
      <View style={[styles.stripe, { backgroundColor: isTopEvent ? c.gold : c.primary }]} />
      <View style={styles.body}>
        <View style={styles.headerRow}>
          <View style={[styles.datePill, { backgroundColor: c.cardAlt, borderColor: c.goldLight }]}>
            <Ionicons name="calendar" size={12} color={c.primary} />
            <Text style={[styles.date, { color: c.primaryDark }]}>{date}</Text>
          </View>
          {isTopEvent && <Ionicons name="star" size={16} color={c.gold} />}
        </View>
        <Animated.Text style={[styles.title, { color: isAdvertisement ? titleColor : c.text }]}>
          {title}
        </Animated.Text>
        {!!desc && <Text style={[styles.desc, { color: c.textSecondary }]}>{desc}</Text>}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    borderRadius: 16,
    marginBottom: 14,
    overflow: "hidden",
    elevation: 3,
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  stripe: { width: 5 },
  body: { flex: 1, padding: 16 },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  datePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  date: { fontSize: 12, fontWeight: "700" },
  title: { fontSize: 17, fontWeight: "700" },
  desc: { fontSize: 14, marginTop: 6, lineHeight: 21 },
});
