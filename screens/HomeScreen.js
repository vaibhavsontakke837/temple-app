import { useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import HeaderBanner from "../components/HeaderBanner";
import BlessingFooter from "../components/mobile/BlessingFooter";
import DailyThoughtCard from "../components/mobile/DailyThoughtCard";
import EventsList from "../components/mobile/EventsList";
import ScreenContainer from "../components/mobile/ScreenContainer";
import SectionHeader from "../components/mobile/SectionHeader";
import TempleHighlights from "../components/mobile/TempleHighlights";
import TimingCard from "../components/mobile/TimingCard";

export default function HomeScreen() {
  const { t } = useTranslation();
  // Set when the user opens the app by tapping the daily suvichar notification.
  const { focus, ts } = useLocalSearchParams();
  const scrollRef = useRef(null);
  const [thoughtY, setThoughtY] = useState(null);

  const focusKey = focus === "suvichar" ? String(ts || "1") : null;

  useEffect(() => {
    if (!focusKey || thoughtY == null) return;
    const id = setTimeout(() => {
      scrollRef.current?.scrollTo({ y: Math.max(thoughtY - 16, 0), animated: true });
    }, 250);
    return () => clearTimeout(id);
  }, [focusKey, thoughtY]);

  return (
    <ScreenContainer scrollRef={scrollRef}>
      <HeaderBanner />

      <TempleHighlights />

      <SectionHeader title={t("dailyTimings")} />
      <TimingCard />

      <SectionHeader title={t("upcomingEvents")} />
      <EventsList limit={6} />

      <DailyThoughtCard
        highlightKey={focusKey}
        onLayout={(e) => setThoughtY(e.nativeEvent.layout.y)}
      />

      <BlessingFooter />
    </ScreenContainer>
  );
}
