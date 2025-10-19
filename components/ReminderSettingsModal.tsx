
import React, { useState, useEffect } from 'react';

interface ReminderSettings {
  enabled: boolean;
  time: string;
}

interface ReminderSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (settings: ReminderSettings) => void;
  initialSettings: ReminderSettings;
}

const ReminderSettingsModal: React.FC<ReminderSettingsModalProps> = ({ isOpen, onClose, onSave, initialSettings }) => {
  const [settings, setSettings] = useState<ReminderSettings>(initialSettings);
  const [permission, setPermission] = useState<NotificationPermission>('default');

  useEffect(() => {
    setSettings(initialSettings);
    if ('Notification' in window) {
      setPermission(Notification.permission);
    }
  }, [isOpen, initialSettings]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(settings);
  };

  const handleRequestPermission = async () => {
    if ('Notification' in window) {
      const result = await Notification.requestPermission();
      setPermission(result);
      // If permission is granted, auto-enable and save
      if (result === 'granted') {
          const newSettings = { ...settings, enabled: true };
          setSettings(newSettings);
          onSave(newSettings);
      }
    }
  };

  const renderPermissionStatus = () => {
    switch (permission) {
      case 'granted':
        return <p className="text-sm text-green-600">Notifications are enabled for this site.</p>;
      case 'denied':
        return <p className="text-sm text-red-600">Notifications are blocked. Please enable them in your browser settings.</p>;
      default:
        return (
          <button onClick={handleRequestPermission} className="text-sm text-blue-600 hover:underline">
            Click here to enable notifications.
          </button>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center animate-fade-in" aria-modal="true" role="dialog">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md m-4">
        <div className="p-6 border-b">
          <h2 className="text-lg font-bold text-brand-text-main">Reminder Settings</h2>
          <p className="text-sm text-brand-text-secondary">Set a daily reminder to log your health data.</p>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <label htmlFor="reminder-enabled" className="font-semibold text-brand-text-main">
              Enable Daily Reminders
            </label>
            <button
              role="switch"
              aria-checked={settings.enabled}
              id="reminder-enabled"
              onClick={() => setSettings(s => ({ ...s, enabled: !s.enabled }))}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.enabled ? 'bg-brand-primary' : 'bg-gray-300'}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.enabled ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>

          {settings.enabled && (
            <div className="animate-fade-in">
              <label htmlFor="reminder-time" className="block text-sm font-medium text-brand-text/80 mb-1">
                Reminder Time
              </label>
              <input
                type="time"
                id="reminder-time"
                value={settings.time}
                onChange={(e) => setSettings(s => ({ ...s, time: e.target.value }))}
                className="w-full px-3 py-2 bg-gray-50/50 border border-gray-300/50 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-transparent"
              />
            </div>
          )}

          <div className="p-3 bg-gray-50 rounded-lg border">
            <h4 className="font-semibold text-sm mb-1">Notification Status</h4>
            {renderPermissionStatus()}
          </div>
        </div>
        <div className="px-6 py-4 bg-gray-50 rounded-b-xl flex justify-end items-center space-x-3">
          <button onClick={onClose} className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border rounded-lg hover:bg-gray-100">
            Cancel
          </button>
          <button onClick={handleSave} className="px-4 py-2 text-sm font-semibold text-white bg-brand-primary rounded-lg hover:opacity-90">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReminderSettingsModal;
