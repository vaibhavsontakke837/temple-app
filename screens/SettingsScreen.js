import { useTranslation } from "react-i18next";
import { Switch, StyleSheet, Text, View } from "react-native";
import { LANGUAGE_SWITCH_ENABLED, useLanguage } from "../context/LanguageContext";
import { useThemeContext } from "../context/ThemeContext";

import LanguageCard from "../components/mobile/LanguageCard";
import ScreenContainer from "../components/mobile/ScreenContainer";
import SectionHeader from "../components/mobile/SectionHeader";

export default function SettingsScreen() {
  const { t } = useTranslation();
  const { changeLanguage, currentLanguage } = useLanguage();
  const { mode, toggleTheme, theme } = useThemeContext();

  return (
    <ScreenContainer>
      {/* Language choice is hidden while the app is Marathi only (see LanguageContext). */}
      {LANGUAGE_SWITCH_ENABLED && (
        <>
          <SectionHeader title={t("language")} />

          <LanguageCard
            title={t("english")}
            selected={currentLanguage === "en"}
            onPress={() => changeLanguage("en")}
          />

          <LanguageCard
            title={t("marathi")}
            selected={currentLanguage === "mr"}
            onPress={() => changeLanguage("mr")}
          />
        </>
      )}

      <SectionHeader title={t("themeLabel")} style={LANGUAGE_SWITCH_ENABLED ? { marginTop: 20 } : null} />

      <View style={[styles.themeCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <Text style={[styles.themeText, { color: theme.colors.text }]}>
          {mode === "light" ? t("lightMode") : t("darkMode")}
        </Text>
        <Switch
          value={mode === "dark"}
          onValueChange={toggleTheme}
          trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
          thumbColor={"#FFFFFF"}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  themeCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    marginVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
  },
  themeText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
