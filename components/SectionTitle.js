import SectionHeader from "./mobile/SectionHeader";

export default function SectionTitle({ title, style }) {
  return <SectionHeader title={title} style={[{ marginTop: 4 }, style]} />;
}
