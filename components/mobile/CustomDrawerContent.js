import { Ionicons } from "@expo/vector-icons";
import { DrawerItem } from "@react-navigation/drawer";
import { LinearGradient } from "expo-linear-gradient";
import { useTranslation } from "react-i18next";
import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useTemple } from "../../context/TempleContext";
import { useThemeContext } from "../../context/ThemeContext";
import i18n from "../../i18n";
import Constants from "expo-constants";

const APP_VERSION = Constants.expoConfig?.version;

export default function CustomDrawerContent(props) {
  const { t } = useTranslation();
  const { selectedTempleId } = useTemple();
  const { theme } = useThemeContext();
  const insets = useSafeAreaInsets();
  const currentRoute = props.state.routeNames[props.state.index];

  const switchLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  const menuItem = (label, route, icon) => (
    <DrawerItem
      label={t(label)}
      icon={({ color, size }) => (
        <Ionicons
          name={icon}
          size={22}
          color={currentRoute === route ? theme.colors.primary : theme.colors.text}
        />
      )}
      focused={currentRoute === route}
      activeBackgroundColor={theme.colors.primary + "1F"}
      activeTintColor={theme.colors.primary}
      inactiveTintColor={theme.colors.text}
      labelStyle={[styles.drawerLabel, { color: currentRoute === route ? theme.colors.primary : theme.colors.text }]}
      style={styles.drawerItem}
      onPress={() => props.navigation.navigate(route)}
    />
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.cream }]}>
      <SafeAreaView style={styles.safeArea}>
        {/* Gradient Header */}
        <LinearGradient
          colors={theme.colors.drawerGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.header, { borderBottomColor: theme.colors.gold }]}
        >
          <Image
            source={require("../../assets/gallery/6.jpg")}
            style={[styles.maharajImage, { borderColor: theme.colors.goldLight }]}
          />

          <View style={styles.headerText}>
            <Text style={[styles.om, { color: theme.colors.goldLight }]}>॥ श्री ॥</Text>
            <Text style={styles.title}>
              {t(`temples.${selectedTempleId}.templeName`)}
            </Text>

            <Text style={styles.subtitle}>
              {t(`temples.${selectedTempleId}.templeSubtitle`)}
            </Text>
          </View>
        </LinearGradient>

        {/* Menu */}
        <View style={styles.menu}>
          {menuItem("home", "home", "home-outline")}
          {menuItem("aarti", "aarti", "flame-outline")}
          {menuItem("events", "event", "calendar-outline")}
          {menuItem("facilities", "facilities", "business-outline")}
          {menuItem("information", "information", "information-circle-outline")}
          {menuItem("gallery", "gallery", "images-outline")}
          {menuItem("contact", "contact", "call-outline")}
          {menuItem("settings", "settings", "settings-outline")}
        </View>

        {/* Footer */}
        <View style={[styles.footer, { paddingBottom: insets.bottom + 10, borderTopColor: theme.colors.border }]}>
          <View style={styles.footerOrnament}>
            <View style={[styles.footerLine, { backgroundColor: theme.colors.gold }]} />
            <View style={[styles.footerDiamond, { backgroundColor: theme.colors.gold }]} />
            <View style={[styles.footerLine, { backgroundColor: theme.colors.gold }]} />
          </View>

          <Text style={[styles.footerLabel, { color: theme.colors.textSecondary }]}>
            {t("footerDevelopedBy")}
          </Text>
          <Text style={[styles.footerName, { color: theme.colors.primary }]}>
            {t("footerDeveloperName")}
          </Text>
          <Text style={[styles.footerText, { color: theme.colors.textSecondary }]}>
            {t("footerCopyright", { year: new Date().getFullYear() })}
          </Text>
          {!!APP_VERSION && (
            <Text style={[styles.footerVersion, { color: theme.colors.textSecondary }]}>
              v{APP_VERSION}
            </Text>
          )}
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  safeArea: {
    flex: 1,
  },

  om: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 4,
  },

  header: {
    borderBottomWidth: 3,
    paddingVertical: 40,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
  },

  maharajImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,

    marginRight: 15,
  },

  headerText: {
    flex: 1,
  },

  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  subtitle: {
    color: "#fff",
    fontSize: 14,
    marginTop: 5,
    opacity: 0.9,
  },

  menu: {
    flex: 1,
    marginTop: 2,
  },

  drawerItem: {
    borderRadius: 12,
    marginHorizontal: 10,
    marginVertical: 1,
    paddingVertical: 0,
    minHeight: 48,
  },

  drawerLabel: {
    fontSize: 15,
    fontWeight: "600",
    marginLeft: 8, // gap between menu icon and label
  },

  languageContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },

  languageTitle: {
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 6,
  },

  languageButtons: {
    flexDirection: "row",
  },

  langBtn: {
    backgroundColor: "#eee",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginRight: 8,
  },

  langText: {
    fontSize: 12,
    fontWeight: "500",
  },

  footer: {
    paddingTop: 10,
    paddingHorizontal: 18,
    alignItems: "center",
    borderTopWidth: 1,
  },

  footerOrnament: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },

  footerLine: { width: 28, height: 1 },

  footerDiamond: {
    width: 5,
    height: 5,
    marginHorizontal: 5,
    transform: [{ rotate: "45deg" }],
  },

  footerLabel: {
    fontSize: 11,
    letterSpacing: 0.3,
  },

  footerName: {
    fontSize: 15,
    fontWeight: "800",
    marginTop: 2,
    marginBottom: 6,
  },

  footerText: {
    fontSize: 10.5,
    textAlign: "center",
    lineHeight: 15,
  },

  footerVersion: {
    fontSize: 10,
    marginTop: 4,
    opacity: 0.7,
  },
});