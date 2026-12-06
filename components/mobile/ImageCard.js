import { Image, StyleSheet, View } from "react-native";
import { theme } from "../../styles/theme";

export default function ImageCard({ source, style }) {
  return (
    <View style={[styles.card, style]}>
      <Image source={source} style={styles.image} resizeMode="cover" />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: theme.radii.md,
    overflow: "hidden",
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadow.soft,
    position: "relative",
  },
  image: {
    width: "100%",
    height: 140,
  },
});
