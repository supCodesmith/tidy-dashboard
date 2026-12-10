import { useEffect, useState } from "react";
import { X, Trash2, Plus, ChevronDown, Sun, Moon } from "lucide-react";
import "./SettingsPanel.css";

const presetColors = [
  "#E58B50",
  "#DB6B65",
  "#8B78D1",
  "#579B83",
  "#5689C7",
  "#C69A45",
  "#D478A5",
  "#687783",
];

const themeOptions = [
  {
    id: "sunset",
    name: "Sunset Pop",
    background: "#F7F3EF",
    accent: "#E58B50",
    secondary: "#D97870",
  },
  {
    id: "aurora",
    name: "Aurora",
    background: "#F4F1FC",
    accent: "#8873DE",
    secondary: "#5689C7",
  },
  {
    id: "mint",
    name: "Mint",
    background: "#F0F5F0",
    accent: "#579B83",
    secondary: "#A3C99E",
  },
  {
    id: "midnight",
    name: "Midnight",
    background: "#252B3D",
    accent: "#647DDA",
    secondary: "#8873DE",
  },
];

function SettingsPanel({
  labels,
  onAddLabel,
  onDeleteLabel,
  onClose,
  theme,
  onThemeChange,
  mode,
  onModeChange,
}) {
  const [name, setName] = useState("");
  const [color, setColor] = useState("#E58B50");
  const [error, setError] = useState("");

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      setError("Please enter a label name.");
      return;
    }

    const duplicateLabel = labels.some(
      (label) => label.name.toLowerCase() === trimmedName.toLowerCase(),
    );

    if (duplicateLabel) {
      setError("A label with this name already exists.");
      return;
    }

    onAddLabel({
      name: trimmedName,
      color,
    });

    setName("");
    setColor("#E58B50");
    setError("");
  }

  return (
    <div className="settings-backdrop" onClick={onClose}>
      <aside
        className="settings-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="settings-header">
          <div>
            <h2 id="settings-title">Settings</h2>
            <p>Manage your dashboard labels.</p>
          </div>

          <button
            type="button"
            className="settings-close-button"
            onClick={onClose}
            aria-label="Close settings"
          >
            <X size={20} />
          </button>
        </div>

        <div className="settings-content">
          {/* Appearance settings */}

          <details className="settings-accordion" open>
            <summary className="settings-accordion-trigger">
              <span className="accordion-title">Appearance</span>
              <ChevronDown className="accordion-chevron" size={18} />
            </summary>

            <div className="settings-accordion-content">
              <p className="settings-description">
                Choose the colors and appearance of your workspace.
              </p>

              <p className="theme-section-title">Color themes</p>

              <div className="theme-options">
                {themeOptions.map((themeOption) => (
                  <button
                    key={themeOption.id}
                    type="button"
                    className={`theme-option ${
                      theme === themeOption.id ? "active" : ""
                    }`}
                    onClick={() => onThemeChange(themeOption.id)}
                    aria-pressed={theme === themeOption.id}
                  >
                    <div
                      className="theme-preview"
                      style={{
                        "--preview-bg": themeOption.background,
                        "--preview-accent": themeOption.accent,
                        "--preview-secondary": themeOption.secondary,
                      }}
                    >
                      <span />
                      <span />
                      <span />
                    </div>

                    <span className="theme-option-name">
                      {themeOption.name}
                    </span>
                  </button>
                ))}
              </div>

              <div className="appearance-mode">
                <span>Display mode</span>

                <div className="mode-options">
                  <button
                    type="button"
                    className={mode === "light" ? "active" : ""}
                    onClick={() => onModeChange("light")}
                    aria-pressed={mode === "light"}
                  >
                    <Sun size={15} />
                    Light
                  </button>

                  <button
                    type="button"
                    className={mode === "dark" ? "active" : ""}
                    onClick={() => onModeChange("dark")}
                    aria-pressed={mode === "dark"}
                  >
                    <Moon size={15} />
                    Dark
                  </button>
                </div>
              </div>
            </div>
          </details>

          {/* Create label accordion */}
          <details className="settings-accordion label-creation">
            <summary className="settings-accordion-trigger">
              <span className="accordion-title">Create a label</span>
              <ChevronDown className="accordion-chevron" size={18} />
            </summary>

            <div className="settings-accordion-content">
              <p className="settings-description">
                Organize your cards with custom colored labels.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="label-name">Label name</label>

                  <input
                    id="label-name"
                    type="text"
                    placeholder="e.g. Revenue"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      setError("");
                    }}
                  />
                </div>

                <div className="color-picker-section">
                  <label htmlFor="label-color">Choose a color</label>

                  <div className="color-picker-row">
                    <input
                      id="label-color"
                      type="color"
                      value={color}
                      onChange={(event) => setColor(event.target.value)}
                    />

                    <span>{color.toUpperCase()}</span>
                  </div>

                  <p className="preset-title">Preset colors</p>

                  <div className="color-swatches">
                    {presetColors.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        className={`color-swatch ${
                          color.toLowerCase() === preset.toLowerCase()
                            ? "selected"
                            : ""
                        }`}
                        style={{ backgroundColor: preset }}
                        onClick={() => setColor(preset)}
                        aria-label={`Choose color ${preset}`}
                        aria-pressed={
                          color.toLowerCase() === preset.toLowerCase()
                        }
                      />
                    ))}
                  </div>
                </div>

                {error && (
                  <p className="settings-error" role="alert">
                    {error}
                  </p>
                )}

                <button type="submit" className="create-label-button">
                  <Plus size={17} />
                  Create Label
                </button>
              </form>
            </div>
          </details>

          {/* Existing labels accordion */}
          <details className="settings-accordion existing-labels">
            <summary className="settings-accordion-trigger">
              <span className="accordion-title">Your labels</span>

              <div className="accordion-right">
                <span className="accordion-count">{labels.length}</span>
                <ChevronDown className="accordion-chevron" size={18} />
              </div>
            </summary>

            <div className="settings-accordion-content">
              {labels.length === 0 ? (
                <p className="no-labels">No labels created yet.</p>
              ) : (
                <div className="label-list">
                  {labels.map((label) => (
                    <div className="label-item" key={label.id}>
                      <div className="label-item-name">
                        <span
                          className="label-color-dot"
                          style={{ backgroundColor: label.color }}
                        />
                        <span>{label.name}</span>
                      </div>

                      <button
                        type="button"
                        className="delete-label-button"
                        onClick={() => onDeleteLabel(label.id)}
                        aria-label={`Delete ${label.name} label`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </details>
        </div>
      </aside>
    </div>
  );
}

export default SettingsPanel;
