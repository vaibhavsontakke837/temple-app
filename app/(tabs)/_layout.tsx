import { useRouter } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import AppHeader from "../../components/mobile/AppHeader";
import CustomDrawerContent from "../../components/mobile/CustomDrawerContent";
import { listenForSuvicharTaps, scheduleDailySuvichar } from "../../utils/suvicharNotifications";

export default function TabsLayout() {
  const router = useRouter();
  const { i18n } = useTranslation();

  // (Re)schedule the next month of daily suvichar notifications, in the
  // current app language, whenever the app opens or the language changes.
  useEffect(() => {
    scheduleDailySuvichar(i18n.language);
  }, [i18n.language]);

  // Tapping a suvichar notification opens Home and scrolls to the आजचा सुविचार card.
  useEffect(
    () =>
      listenForSuvicharTaps(() =>
        router.navigate({ pathname: "/home", params: { focus: "suvichar", ts: String(Date.now()) } } as any)
      ),
    [router]
  );

  return (
    <Drawer
      initialRouteName="home"
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{ header: () => <AppHeader /> }}
    />
  );
}
