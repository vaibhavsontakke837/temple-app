import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";
import i18n from "../i18n/index";

const LANGUAGE_KEY = "@app_language";

// For now the app is Marathi only: the language choice is hidden in Settings and
// any previously saved choice (e.g. English) is ignored.
// Set to true to bring back the English / Marathi option.
export const LANGUAGE_SWITCH_ENABLED = false;
const DEFAULT_LANGUAGE = "mr";

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [currentLanguage, setCurrentLanguage] = useState("mr");

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const savedLanguage = LANGUAGE_SWITCH_ENABLED
          ? await AsyncStorage.getItem(LANGUAGE_KEY)
          : null;
        const languageToUse = savedLanguage || DEFAULT_LANGUAGE;
        setCurrentLanguage(languageToUse);
        await i18n.changeLanguage(languageToUse);
      } catch (e) {
        console.warn("Failed to load language", e);
      } finally {
        setLoading(false);
      }
    };

    loadLanguage();
  }, []);

  const changeLanguage = async (lang) => {
    try {
      setCurrentLanguage(lang);
      await AsyncStorage.setItem(LANGUAGE_KEY, lang);
      await i18n.changeLanguage(lang);
    } catch (e) {
      console.warn("Failed to save language", e);
    }
  };

  return (
    <LanguageContext.Provider value={{ changeLanguage, loading, currentLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return ctx;
};
