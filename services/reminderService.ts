
// A simple service to manage local notifications for daily reminders.

const STORAGE_KEY = 'cycleSenseReminderSettings';

interface ReminderSettings {
  enabled: boolean;
  time: string; // HH:MM format
}

let reminderTimeoutId: number | undefined;

/**
 * Loads reminder settings from localStorage.
 * @returns The saved settings or defaults.
 */
export function loadSettings(): ReminderSettings {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : { enabled: false, time: '09:00' };
  } catch (error) {
    console.error("Failed to load reminder settings:", error);
    return { enabled: false, time: '09:00' };
  }
}

/**
 * Saves reminder settings to localStorage.
 * @param settings The settings to save.
 */
export function saveSettings(settings: ReminderSettings): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error("Failed to save reminder settings:", error);
  }
}

/**
 * Requests permission from the user to show notifications.
 * @returns A promise that resolves with the permission status.
 */
export async function requestPermission(): Promise<NotificationPermission> {
  if (!('Notification' in window)) {
    alert('This browser does not support desktop notifications.');
    return 'denied';
  }
  return Notification.requestPermission();
}

/**
 * Shows the reminder notification.
 */
function showNotification() {
  new Notification('CycleSense AI Reminder', {
    body: "It's time to log your daily health signs!",
    icon: '/vite.svg', // You can replace this with a proper app icon URL
  });
}

/**
 * Cancels any scheduled notification.
 */
export function cancelNotification() {
  if (reminderTimeoutId) {
    clearTimeout(reminderTimeoutId);
    reminderTimeoutId = undefined;
    console.log('Reminder canceled.');
  }
}

/**
 * Schedules the next notification.
 * @param time The time in HH:MM format.
 */
export function scheduleNotification(time: string) {
  cancelNotification(); // Clear any existing reminder

  if (!('Notification' in window) || Notification.permission !== 'granted') {
    console.log('Notification permission not granted. Cannot schedule reminder.');
    return;
  }

  const [hours, minutes] = time.split(':').map(Number);
  const now = new Date();

  const nextNotificationDate = new Date();
  nextNotificationDate.setHours(hours, minutes, 0, 0);

  // If the time has already passed for today, schedule it for tomorrow
  if (nextNotificationDate <= now) {
    nextNotificationDate.setDate(nextNotificationDate.getDate() + 1);
  }

  const msUntilNext = nextNotificationDate.getTime() - now.getTime();
  
  console.log(`Scheduling next reminder for ${nextNotificationDate.toLocaleString()}`);

  reminderTimeoutId = window.setTimeout(() => {
    showNotification();
    // Reschedule for the next day after showing
    scheduleNotification(time);
  }, msUntilNext);
}
