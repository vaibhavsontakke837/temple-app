import { Platform } from "react-native";
import { getSuvicharForDate } from "../data/suvichar";

// Local ("static") notifications: no server needed. Each time the app opens we
// schedule the next DAYS_AHEAD mornings, each with that day's suvichar — the
// same one the Home screen shows on that date.
//
// expo-notifications is a native module. On an app build made before it was
// added, loading it throws; we catch that so the rest of the app still works.
let Notifications = null;
try {
  Notifications = require("expo-notifications");
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
} catch (e) {
  Notifications = null;
  console.warn("expo-notifications not available in this build; rebuild the app to enable daily suvichar.", e);
}

export const SUVICHAR_CHANNEL_ID = "daily-suvichar";
const NOTIFY_HOUR = 7; // 7:00 AM local time
const NOTIFY_MINUTE = 0;
const DAYS_AHEAD = 30;

const TITLES = {
  mr: "॥ आजचा सुविचार ॥",
  en: "॥ Thought of the Day ॥",
};

async function ensureChannel() {
  if (Platform.OS !== "android") return;
  await Notifications.setNotificationChannelAsync(SUVICHAR_CHANNEL_ID, {
    name: "आजचा सुविचार (Daily Suvichar)",
    importance: Notifications.AndroidImportance.DEFAULT,
    lightColor: "#E8650A",
  });
}

async function ensurePermission() {
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;
  const asked = await Notifications.requestPermissionsAsync();
  return asked.granted;
}

export async function scheduleDailySuvichar(lang = "mr") {
  if (!Notifications) return;
  try {
    await ensureChannel(); // Android 13+: channel must exist before asking permission
    if (!(await ensurePermission())) return;

    // Replace the previous batch (language may have changed, days have passed).
    const scheduled = await Notifications.getAllScheduledNotificationsAsync();
    await Promise.all(
      scheduled
        .filter((n) => n.content.data?.type === "suvichar")
        .map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier))
    );

    const now = new Date();
    const l = lang === "en" ? "en" : "mr";

    for (let i = 0; i <= DAYS_AHEAD; i++) {
      const when = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, NOTIFY_HOUR, NOTIFY_MINUTE);
      if (when <= now) continue; // today's time already passed

      const s = getSuvicharForDate(when, l);
      const body = [s.text, s.meaning, `— ${s.author}`].filter(Boolean).join("\n");

      await Notifications.scheduleNotificationAsync({
        content: {
          title: TITLES[l],
          body,
          data: { type: "suvichar", suvicharId: s.id },
          color: "#E8650A",
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: when,
          channelId: SUVICHAR_CHANNEL_ID,
        },
      });
    }
  } catch (e) {
    console.warn("Could not schedule suvichar notifications", e);
  }
}

// Calls onOpen() when the user taps a suvichar notification — whether the app
// was closed (cold start), in the background, or already open.
// Returns a cleanup function.
export function listenForSuvicharTaps(onOpen) {
  if (!Notifications) return () => {};

  const handled = new Set();
  const handle = (response) => {
    if (!response) return;
    const id = response.notification.request.identifier;
    if (handled.has(id)) return;
    if (response.notification.request.content.data?.type !== "suvichar") return;
    if (response.actionIdentifier !== Notifications.DEFAULT_ACTION_IDENTIFIER) return;
    handled.add(id);
    try {
      Notifications.clearLastNotificationResponse();
    } catch {}
    onOpen();
  };

  let sub = null;
  try {
    // App was opened from a notification while it was closed.
    Notifications.getLastNotificationResponseAsync().then(handle).catch(() => {});
    sub = Notifications.addNotificationResponseReceivedListener(handle);
  } catch (e) {
    console.warn("Could not listen for notification taps", e);
  }
  return () => sub?.remove();
}
