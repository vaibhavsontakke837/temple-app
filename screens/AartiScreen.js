import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useThemeContext } from "../context/ThemeContext";

const AARTI_LINES = [
  "विराळ ग्रामी ब्रह्ममुर्ती वर्णा वया दयावे स्फुर्ती",
  "जगामध्ये तुमची किर्ती म्हनोणी मी करीतो तुमची आरती",
  "भानुसम दिसे उदर शोभा - भानुसम दिसे उदर शोभा",
  "रूमाल जर तार गळा पुष्पाहार दिसे गुलजार",
  "इच्दा पुरवी दासाची आरती करू सद्‌गुरूची धोंडुतात्या महाराजांची आरती ॥१॥",
  " ",
  "ब्रह्मचारी वृत्त ज्याचे नाम स्मरण देवाचे",
  "पुजन करे गणपतीचे तुरे वाहिले दुर्वाचे",
  "पितांबर शोभे तसा पिवळा - पितांबर शोभे तसा पिवळा",
  "घालुनी आसण वरी बैसुन मुर्ती स्थापून",
  "पुजा करी भास्कराची करू सद्‌गुरूची धोंडुतात्या महाराजी आरती ॥२॥",
    " ",
  "जगामध्ये वागायची वृत्ती भोळा जसा उमापती",
  "कोपला सुर्य कलाती रजतम मदन भस्म होती",
  "मंदार आधीक पुष्प शोभा - मदार अधीक पुष्प शोभा",
  "वाद्य झण झणीत मंत्र मुखी म्हणीत",
  "आम्हाला आस ह्या चरणाची आरती करू सद्‌गुरूची धोंडुतात्या महाराजी आरती ॥३॥",
    " ",
  "माय बापाची सेवा केली प्रसन्नता देवाची झाली",
  "मुळ जणाची माऊली करी कृपेची सावली",
  "आंबादास भक्त भोळा - आंबादास भक्त भोळा",
  "लाविला भक्ती जिवाळा उघडीला ज्ञानाचा डोळा",
  "आम्हाला आस या चरणाची आरती करू सद्‌‌गुरूची धोंडुतात्या महाराजाची आरती ॥४॥",
];

export default function AartiScreen() {
  const { t } = useTranslation();
  const { theme } = useThemeContext();
  const c = theme.colors;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: c.cream }}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.card, { backgroundColor: c.card, borderColor: c.gold, shadowColor: c.shadow }]}>
        <View style={[styles.innerBorder, { borderColor: c.goldLight }]}>
          <View style={[styles.diyaWrap, { backgroundColor: c.cardAlt, borderColor: c.goldLight }]}>
            <Ionicons name="flame" size={30} color={c.primary} />
          </View>
          <Text style={[styles.shri, { color: c.gold }]}>॥ श्री ॥</Text>
          <Text style={[styles.heading, { color: c.maroon }]}>{t("aarti")}</Text>
          <Text style={[styles.label, { color: c.primaryDark }]}>
            श्री समर्थ सद्गुरू धोंडुतात्या महाराजांची आरती
          </Text>
          <View style={styles.ornament}>
            <View style={[styles.ornLine, { backgroundColor: c.gold }]} />
            <View style={[styles.ornDiamond, { backgroundColor: c.gold }]} />
            <View style={[styles.ornLine, { backgroundColor: c.gold }]} />
          </View>

          {AARTI_LINES.map((line, index) =>
            line.trim() === "" ? (
              <Text key={index} style={[styles.verseBreak, { color: c.gold }]}>✦</Text>
            ) : (
              <Text key={index} style={[styles.text, { color: c.text }]}>
                {line}
              </Text>
            )
          )}

          <Text style={[styles.shri, { color: c.gold, marginTop: 18 }]}>॥ जय सद्गुरू ॥</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 14,
    paddingBottom: 40,
  },
  card: {
    borderRadius: 20,
    borderWidth: 2,
    padding: 6,
    elevation: 4,
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  innerBorder: {
    borderRadius: 15,
    borderWidth: 1,
    paddingVertical: 22,
    paddingHorizontal: 14,
    alignItems: "center",
  },
  diyaWrap: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  shri: {
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 2,
  },
  heading: {
    fontSize: 24,
    fontWeight: "800",
    marginTop: 4,
  },
  label: {
    fontSize: 15,
    fontWeight: "700",
    marginTop: 6,
    textAlign: "center",
  },
  ornament: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 16,
  },
  ornLine: { width: 50, height: 1.5 },
  ornDiamond: { width: 7, height: 7, marginHorizontal: 6, transform: [{ rotate: "45deg" }] },
  text: {
    fontSize: 15,
    lineHeight: 27,
    fontWeight: "500",
    textAlign: "center",
  },
  verseBreak: {
    fontSize: 14,
    marginVertical: 10,
  },
});
