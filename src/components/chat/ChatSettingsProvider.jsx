import { useEffect, useMemo, useState } from "react";
import {
  ChatSettingsContext,
  DEFAULT_SETTINGS,
  SETTINGS_KEY,
} from "./ChatSettingsContext";

/**
 * Holds the applied chat settings (name, icon, theme) that the rest of the
 * widget (header, aria-labels, accent color) reads from. Overrides the code
 * defaults from config/assistant.js. Nothing here changes until the settings
 * panel's Save button calls `save(draft)` — the panel keeps its own local
 * draft while editing, so an unsaved edit never leaks into the live widget.
 * To change the default for everyone, edit config/assistant.js.
 */
export default function ChatSettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null");
      if (saved && typeof saved === "object") {
        setSettings((s) => ({ ...s, ...saved }));
      }
    } catch {
      /* ignore malformed storage */
    }
  }, []);

  const value = useMemo(() => {
    const save = (next) => {
      setSettings(next);
      try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
      } catch {
        /* storage may be unavailable */
      }
    };

    const reset = () => {
      try {
        localStorage.removeItem(SETTINGS_KEY);
      } catch {
        /* ignore */
      }
      setSettings(DEFAULT_SETTINGS);
    };

    return { settings, save, reset };
  }, [settings]);

  return (
    <ChatSettingsContext.Provider value={value}>
      {children}
    </ChatSettingsContext.Provider>
  );
}
