import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "expo-router";
import { useTranslation } from "react-i18next";
import { Image, Pressable, StatusBar, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTemple } from "../../context/TempleContext";
import { useThemeContext } from "../../context/ThemeContext";

export default function AppHeader() {
  const navigation = useNavigation();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { theme } = useThemeContext();
  const { selectedTemple, selectedTempleId } = useTemple();

  if (!selectedTemple) return null;

  return (
    <LinearGradient
      colors={theme.colors.headerGradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.container, { paddingTop: insets.top + 8, borderBottomColor: theme.colors.gold }]}
    >
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <Pressable
        onPress={() => navigation.openDrawer()}
        style={styles.menuBtn}
        hitSlop={10}
        android_ripple={{ color: "rgba(255,255,255,0.25)", borderless: true }}
      >
        <Ionicons name="menu" size={28} color="#fff" />
      </Pressable>

      <View style={styles.center}>
        <Text style={[styles.om, { color: theme.colors.goldLight }]}>॥ श्री ॥</Text>
        <Text numberOfLines={2} style={styles.title}>
          {t(`temples.${selectedTempleId}.desc`)}
        </Text>
      </View>

      <View style={[styles.logoRing, { borderColor: theme.colors.goldLight }]}>
        <Image source={require("../../assets/gallery/6.jpg")} style={styles.logo} />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingBottom: 12,
    borderBottomWidth: 3,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  menuBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.15)",
  },
  center: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 10,
  },
  om: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
    textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.25)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  logoRing: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    padding: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
});
