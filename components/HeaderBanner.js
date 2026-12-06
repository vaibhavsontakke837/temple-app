import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef, useState } from "react";
import { Dimensions, Image, ScrollView, StyleSheet, View } from "react-native";
import { useThemeContext } from "../context/ThemeContext";

const BANNER_IMAGES = [
  require("../assets/gallery/templeside.jpeg"),
  require("../assets/gallery/templefront.jpeg"),
];

export default function HeaderBanner() {
  const { theme } = useThemeContext();
  // Slide width = the banner's own width (screen minus padding), measured on layout.
  const [width, setWidth] = useState(Dimensions.get("window").width - 36);
  const scrollViewRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % BANNER_IMAGES.length;
        scrollViewRef.current?.scrollTo({ x: nextIndex * width, animated: true });
        return nextIndex;
      });
    }, 3500);

    return () => clearInterval(interval);
  }, [width]);

  return (
    <View
      style={[styles.container, { borderColor: theme.colors.goldLight, shadowColor: theme.colors.shadow }]}
      onLayout={(e) => setWidth(e.nativeEvent.layout.width - 4)}
    >
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) =>
          setCurrentIndex(Math.round(e.nativeEvent.contentOffset.x / width))
        }
      >
        {BANNER_IMAGES.map((img, index) => (
          <Image key={index} source={img} style={[styles.image, { width }]} />
        ))}
      </ScrollView>

      <LinearGradient
        colors={["transparent", "rgba(60,20,5,0.55)"]}
        style={styles.fade}
        pointerEvents="none"
      />

      <View style={styles.pagination} pointerEvents="none">
        {BANNER_IMAGES.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              currentIndex === index && { backgroundColor: theme.colors.goldLight, width: 22 },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 4,
    borderRadius: 18,
    borderWidth: 2,
    overflow: "hidden",
    elevation: 5,
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    backgroundColor: "#000",
  },
  image: {
    height: 200,
  },
  fade: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 70,
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: 12,
    left: 0,
    right: 0,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255, 255, 255, 0.55)",
    marginHorizontal: 4,
  },
});
