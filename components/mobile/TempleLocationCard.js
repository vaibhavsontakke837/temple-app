import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { Linking, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { useTemple } from "../../context/TempleContext";
import { useThemeContext } from "../../context/ThemeContext";

// react-native-webview is native: an app build made before it was added
// won't have it, so fall back to a tappable placeholder instead of crashing.
let WebView = null;
if (Platform.OS !== "web") {
  try {
    WebView = require("react-native-webview").WebView;
  } catch {
    WebView = null;
  }
}

// Exact Google Maps listing: "श्री समर्थ धोंडूतात्या मंदिर विराळ",
// J45M+QH6, Viral, Tq. Jalkot, Dist. Latur 413532.
// Searching by name matched a different place (Dongarshelki), so we use the
// listing's exact coordinates and its Google Maps place id (cid) instead.
const TEMPLE_LAT = 18.6094114;
const TEMPLE_LNG = 77.1338879;
const TEMPLE_MAPS_CID = "1990459444466189315";

const MAP_HEIGHT = 220;

function MapPreview({ embedUrl, onPress, c }) {
  if (Platform.OS === "web" && embedUrl) {
    return React.createElement("iframe", {
      src: embedUrl,
      title: "Temple location map",
      style: { width: "100%", height: MAP_HEIGHT, border: 0, display: "block" },
      loading: "lazy",
      referrerPolicy: "no-referrer-when-downgrade",
      allowFullScreen: true,
    });
  }

  if (WebView && embedUrl) {
    const html = `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;height:100%}iframe{border:0;width:100%;height:100%}</style></head><body><iframe src="${embedUrl}" allowfullscreen loading="lazy"></iframe></body></html>`;
    return (
      <WebView
        source={{ html }}
        style={{ height: MAP_HEIGHT }}
        originWhitelist={["*"]}
        javaScriptEnabled
        scrollEnabled={false}
        nestedScrollEnabled
        // Links tapped inside the map (e.g. "View larger map") open in Google Maps.
        onShouldStartLoadWithRequest={(req) => {
          if (req.url.startsWith("about:") || req.url.includes("/maps/embed")) return true;
          Linking.openURL(req.url);
          return false;
        }}
      />
    );
  }

  // Fallback: decorative tile that opens Google Maps.
  return (
    <Pressable onPress={onPress} style={[styles.placeholder, { backgroundColor: c.cardAlt }]}>
      <Ionicons name="map" size={44} color={c.primary} />
      <Ionicons name="location" size={26} color={c.maroon} style={styles.pin} />
    </Pressable>
  );
}

export default function TempleLocationCard() {
  const { t } = useTranslation();
  const { theme } = useThemeContext();
  const { selectedTempleId } = useTemple();
  const c = theme.colors;

  // The stored embed link is zoomed out to district level (~160 km); "!1d" is
  // the view width in metres, so narrow it to show the village around the temple.
  const embedUrl = t(`temples.${selectedTempleId}.mapurl`, { defaultValue: "" }).replace(/!1d[0-9.]+/, "!1d6000");
  const address = t(`temples.${selectedTempleId}.address`);
  // Opens the temple's own Google Maps page (name, photos, reviews).
  const openMaps = () => Linking.openURL(`https://maps.google.com/?cid=${TEMPLE_MAPS_CID}`);
  // Directions to the exact pin.
  const openDirections = () =>
    Linking.openURL(
      `https://www.google.com/maps/dir/?api=1&destination=${TEMPLE_LAT},${TEMPLE_LNG}`
    );

  return (
    <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border, shadowColor: c.shadow }]}>
      <View style={styles.titleRow}>
        <Ionicons name="location" size={20} color={c.primary} />
        <Text style={[styles.title, { color: c.maroon }]}>{t("templeLocationLabel")}</Text>
      </View>

      <View style={[styles.mapFrame, { borderColor: c.goldLight }]}>
        <MapPreview embedUrl={embedUrl} onPress={openMaps} c={c} />
      </View>

      <Text style={[styles.address, { color: c.textSecondary }]}>{address}</Text>

      <View style={styles.buttons}>
        <Pressable
          onPress={openDirections}
          style={({ pressed }) => [styles.btn, { backgroundColor: c.primary, opacity: pressed ? 0.85 : 1 }]}
        >
          <Ionicons name="navigate" size={18} color={c.onPrimary} />
          <Text style={[styles.btnText, { color: c.onPrimary }]}>{t("getDirections")}</Text>
        </Pressable>

        <Pressable
          onPress={openMaps}
          style={({ pressed }) => [
            styles.btn,
            styles.btnOutline,
            { borderColor: c.primary, opacity: pressed ? 0.7 : 1 },
          ]}
        >
          <Ionicons name="map-outline" size={18} color={c.primary} />
          <Text style={[styles.btnText, { color: c.primary }]}>{t("openInMaps")}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 16,
    elevation: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
  },
  mapFrame: {
    borderRadius: 12,
    borderWidth: 2,
    overflow: "hidden",
  },
  placeholder: {
    height: MAP_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
  },
  pin: {
    position: "absolute",
    top: MAP_HEIGHT / 2 - 40,
  },
  address: {
    fontSize: 14,
    lineHeight: 20,
    marginTop: 10,
  },
  buttons: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 12,
  },
  btn: {
    flexGrow: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: 24,
  },
  btnOutline: {
    borderWidth: 1.5,
  },
  btnText: {
    fontSize: 14,
    fontWeight: "700",
  },
});
