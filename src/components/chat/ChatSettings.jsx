import { useEffect, useRef, useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import AssistantAvatar from "./AssistantAvatar";
import {
  useChatSettings,
  ACCENTS,
  ICON_PRESETS,
  DEFAULT_SETTINGS,
} from "./ChatSettingsContext";

const SAVED_MESSAGE_MS = 2000;

/**
 * In-chat settings: rename the assistant, pick its icon (or a custom image
 * URL) and choose a theme accent. Edits only touch a local draft — the live
 * widget (header name, avatar, accent) keeps showing the last *saved* state
 * until "Save changes" is clicked. Closing this panel without saving discards
 * the draft (it's local state, so it simply unmounts).
 */
export default function ChatSettings() {
  const { settings, save, reset } = useChatSettings();
  const [draft, setDraft] = useState(settings);
  const isImage = draft.avatar && typeof draft.avatar === "object";
  const imageUrl = isImage ? draft.avatar.image : "";

  const [justSaved, setJustSaved] = useState(false);
  const savedTimer = useRef(null);

  useEffect(() => () => clearTimeout(savedTimer.current), []);

  const update = (patch) => setDraft((prev) => ({ ...prev, ...patch }));

  const handleSave = () => {
    save(draft);
    setJustSaved(true);
    clearTimeout(savedTimer.current);
    savedTimer.current = setTimeout(() => setJustSaved(false), SAVED_MESSAGE_MS);
  };

  const handleReset = () => {
    reset();
    setDraft(DEFAULT_SETTINGS);
  };

  const setImage = (url) => {
    const v = url.trim();
    update({ avatar: v ? { image: v } : "robot" });
  };

  return (
    <div className="chat-settings">
      {/* Name */}
      <div className="chat-settings__group">
        <label className="chat-settings__label" htmlFor="cs-name">
          Assistant name
        </label>
        <input
          id="cs-name"
          className="chat-settings__input"
          type="text"
          value={draft.name}
          maxLength={24}
          placeholder="e.g. Aria"
          autoComplete="off"
          onChange={(e) => update({ name: e.target.value })}
        />
      </div>

      {/* Icon */}
      <div className="chat-settings__group">
        <span className="chat-settings__label">Chatbot icon</span>
        <div className="chat-settings__icons">
          {ICON_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`chat-settings__icon ${
                draft.avatar === p.id ? "is-active" : ""
              }`}
              onClick={() => update({ avatar: p.id })}
              aria-pressed={draft.avatar === p.id}
            >
              <span className="chat-settings__icon-av">
                <AssistantAvatar size={26} override={p.id} />
              </span>
              <span className="chat-settings__icon-label">{p.label}</span>
            </button>
          ))}
        </div>
        <input
          className="chat-settings__input chat-settings__input--sm"
          type="url"
          value={imageUrl}
          placeholder="Or paste an image URL…"
          autoComplete="off"
          onChange={(e) => setImage(e.target.value)}
        />
      </div>

      {/* Theme */}
      <div className="chat-settings__group">
        <span className="chat-settings__label">Theme</span>
        <div className="chat-settings__accents">
          {ACCENTS.map((a) => (
            <button
              key={a.id}
              type="button"
              className={`chat-settings__accent ${
                draft.accent === a.id ? "is-active" : ""
              }`}
              style={{ "--sw": a.color, "--sw2": a.strong }}
              onClick={() => update({ accent: a.id })}
              aria-pressed={draft.accent === a.id}
              aria-label={a.label}
              title={a.label}
            >
              <span className="chat-settings__swatch" />
            </button>
          ))}
        </div>
      </div>

      <div className="chat-settings__actions">
        <button
          type="button"
          className={`chat-settings__save ${justSaved ? "is-saved" : ""}`}
          onClick={handleSave}
        >
          <span className="chat-settings__save-label">
            {justSaved ? (
              <>
                <Check size={14} /> Saved
              </>
            ) : (
              "Save changes"
            )}
          </span>
        </button>
        <button type="button" className="chat-settings__reset" onClick={handleReset}>
          <RotateCcw size={14} /> Reset to default
        </button>
      </div>

      <p className="chat-settings__note">
        Changes apply once saved, and stick in this browser. To change the
        default for everyone, edit <code>src/config/assistant.js</code>.
      </p>
    </div>
  );
}
