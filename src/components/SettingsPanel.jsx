
import { useEffect, useState } from "react";
import {
  X,
  Trash2,
  Plus,
  ChevronDown,
  UploadCloud,
} from "lucide-react";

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

const fontOptions = [
  { id: "geist", name: "Geist" },
  { id: "manrope", name: "Manrope" },
  { id: "space-grotesk", name: "Space Grotesk" },
  { id: "plus-jakarta", name: "Plus Jakarta Sans" },
  { id: "dm-sans", name: "DM Sans" },
];

const fontSizeOptions = [
  { id: "small", name: "Small" },
  { id: "medium", name: "Medium" },
  { id: "large", name: "Large" },
];

const cardStyleOptions = [
  {
    id: "classic",
    name: "Classic",
    description: "Clean and minimal",
  },
  {
    id: "gradient",
    name: "Gradient",
    description: "Colorful and bold",
  },
  {
    id: "glass",
    name: "Glass",
    description: "Soft and translucent",
  },
  {
    id: "border",
    name: "Accent Border",
    description: "Defined and colorful",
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
  fontFamily,
  onFontFamilyChange,
  fontSize,
  onFontSizeChange,
  cardStyle,
  onCardStyleChange,
  cards,
  onImportData,
}) {
  const [name, setName] = useState("");
  const [color, setColor] = useState("#E58B50");
  const [error, setError] = useState("");
  const [backupMessage, setBackupMessage] = useState("");
  const [isDragging, setIsDragging] = useState(false);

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
      (label) =>
        label.name.toLowerCase() === trimmedName.toLowerCase()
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

  function handleExport() {
    const backupData = {
      cards,
      labels,
      theme,
      mode,
      fontFamily,
      fontSize,
      cardStyle,
    };

    const file = new Blob(
      [JSON.stringify(backupData, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(file);
    const link = document.createElement("a");

    link.href = url;
    link.download = `tidy-backup-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);

    setBackupMessage("Backup downloaded successfully.");
  }

  async function handleImportFile(file) {
    if (!file) return;

    const isJsonFile =
      file.type === "application/json" ||
      file.name.toLowerCase().endsWith(".json");

    if (!isJsonFile) {
      setBackupMessage("Please select a JSON backup file.");
      return;
    }

    try {
      const fileContent = await file.text();
      const importedData = JSON.parse(fileContent);

      if (
        !importedData ||
        !Array.isArray(importedData.cards) ||
        !Array.isArray(importedData.labels)
      ) {
        throw new Error("Invalid backup file.");
      }

      const shouldImport = window.confirm(
        "Restoring a backup will replace your current cards, labels and settings. Continue?"
      );

      if (!shouldImport) {
        setBackupMessage("Import cancelled.");
        return;
      }

      onImportData(importedData);
      setBackupMessage("Backup restored successfully.");
    } catch (error) {
      setBackupMessage(
        "Invalid backup file. Please select a valid TIDY backup."
      );
    }
  }

  function handleFileInput(event) {
    const file = event.target.files?.[0];

    handleImportFile(file);

    event.target.value = "";
  }

  function handleDragOver(event) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
    setIsDragging(true);
  }

  function handleDragLeave(event) {
    event.preventDefault();

    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsDragging(false);
    }
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files?.[0];

    if (file) {
      handleImportFile(file);
    }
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
        {/* Header */}
        <div className="settings-header">
          <div>
            <h2 id="settings-title">Settings</h2>
            <p>Personalize your workspace.</p>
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
          {/* Appearance */}
          <details className="settings-accordion">
            <summary className="settings-accordion-trigger">
              <span className="accordion-title">Appearance</span>
              <ChevronDown className="accordion-chevron" size={18} />
            </summary>

            <div className="settings-accordion-content">
              <p className="settings-description">
                Personalize the colors and appearance of your workspace.
              </p>

              <div className="appearance-control">
                <label>Theme</label>

                <div className="theme-options">
                  {themeOptions.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      className={`theme-option ${
                        theme === option.id ? "active" : ""
                      }`}
                      onClick={() => onThemeChange(option.id)}
                      aria-pressed={theme === option.id}
                    >
                      <span
                        className="theme-preview"
                        style={{
                          backgroundColor: option.background,
                        }}
                      >
                        <span
                          style={{
                            backgroundColor: option.accent,
                          }}
                        />
                        <span
                          style={{
                            backgroundColor: option.secondary,
                          }}
                        />
                      </span>

                      <span>{option.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="appearance-control">
                <label>Color mode</label>

                <div className="mode-options">
                  <button
                    type="button"
                    className={mode === "light" ? "active" : ""}
                    onClick={() => onModeChange("light")}
                    aria-pressed={mode === "light"}
                  >
                    Light
                  </button>

                  <button
                    type="button"
                    className={mode === "dark" ? "active" : ""}
                    onClick={() => onModeChange("dark")}
                    aria-pressed={mode === "dark"}
                  >
                    Dark
                  </button>
                </div>
              </div>
            </div>
          </details>

          {/* Backup and Restore */}
          <details className="settings-accordion backup-section">
            <summary className="settings-accordion-trigger">
              <span className="accordion-title">
                Backup & Restore
              </span>
              <ChevronDown className="accordion-chevron" size={18} />
            </summary>

            <div className="settings-accordion-content backup-content">
              <p className="settings-description">
                Keep a copy of your workspace or restore your saved data.
              </p>

              {/* Export */}
              <div className="backup-option">
                <div className="backup-option-info">
                  <strong>Export your workspace</strong>
                  <span>
                    Download cards, labels and preferences.
                  </span>
                </div>

                <button
                  type="button"
                  className="backup-button"
                  onClick={handleExport}
                >
                  Export backup
                </button>
              </div>

              {/* Drag and drop import */}
              <div className="backup-option">
                <div className="backup-option-info">
                  <strong>Restore your workspace</strong>
                  <span>
                    Drop your TIDY backup file below or browse your files.
                  </span>
                </div>

                <label
                  className={`backup-dropzone ${
                    isDragging ? "dragging" : ""
                  }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <UploadCloud size={28} />

                  <strong>
                    {isDragging
                      ? "Drop your file here"
                      : "Drag and drop your backup"}
                  </strong>

                  <span>or click to browse files</span>

                  <small>JSON files only</small>

                  <input
                    type="file"
                    accept=".json,application/json"
                    onChange={handleFileInput}
                    hidden
                  />
                </label>
              </div>

              {backupMessage && (
                <p className="backup-message" role="status">
                  {backupMessage}
                </p>
              )}
            </div>
          </details>

          {/* Typography */}
          <details className="settings-accordion">
            <summary className="settings-accordion-trigger">
              <span className="accordion-title">Typography</span>
              <ChevronDown className="accordion-chevron" size={18} />
            </summary>

            <div className="settings-accordion-content typography-content">
              <p className="settings-description">
                Personalize how text appears across your workspace.
              </p>

              <div className="typography-control">
                <label>Font family</label>

                <div className="font-family-options">
                  {fontOptions.map((font) => (
                    <button
                      key={font.id}
                      type="button"
                      className={`font-family-option ${
                        fontFamily === font.id ? "active" : ""
                      }`}
                      onClick={() => onFontFamilyChange(font.id)}
                      aria-pressed={fontFamily === font.id}
                    >
                      <span
                        className="font-option-sample"
                        style={{
                          fontFamily:
                            font.id === "system"
                              ? "system-ui"
                              : font.name,
                        }}
                      >
                        Aa
                      </span>

                      <span className="font-option-name">
                        {font.name}
                      </span>

                      {fontFamily === font.id && (
                        <span className="font-option-check">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="typography-control">
                <label>Text size</label>

                <div className="font-size-options">
                  {fontSizeOptions.map((size) => (
                    <button
                      key={size.id}
                      type="button"
                      className={fontSize === size.id ? "active" : ""}
                      onClick={() => onFontSizeChange(size.id)}
                      aria-pressed={fontSize === size.id}
                    >
                      <span className={`size-sample size-${size.id}`}>
                        Aa
                      </span>

                      <span>{size.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="typography-preview">
                <div className="preview-heading">
                  <span>LIVE PREVIEW</span>
                  <span className="preview-status">● Active</span>
                </div>

                <h3>Your space. Your style.</h3>

                <p>
                  A workspace that feels comfortable and easy to read.
                </p>

                <div className="preview-footer">
                  <span>Typography settings</span>

                  <strong>
                    {
                      fontOptions.find(
                        (font) => font.id === fontFamily
                      )?.name
                    }
                  </strong>
                </div>
              </div>
            </div>
          </details>

          {/* Card styles */}
          <details className="settings-accordion">
            <summary className="settings-accordion-trigger">
              <span className="accordion-title">Card styles</span>
              <ChevronDown className="accordion-chevron" size={18} />
            </summary>

            <div className="settings-accordion-content card-style-content">
              <p className="settings-description">
                Choose how your dashboard cards look.
              </p>

              <div className="card-style-options">
                {cardStyleOptions.map((style) => (
                  <button
                    key={style.id}
                    type="button"
                    className={`card-style-option ${
                      cardStyle === style.id ? "active" : ""
                    }`}
                    onClick={() => onCardStyleChange(style.id)}
                    aria-pressed={cardStyle === style.id}
                  >
                    <span
                      className={`card-style-preview preview-${style.id}`}
                    >
                      <span />
                      <span />
                      <span />
                    </span>

                    <span className="card-style-info">
                      <strong>{style.name}</strong>
                      <small>{style.description}</small>
                    </span>

                    {cardStyle === style.id && (
                      <span className="card-style-check">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </details>

          {/* Create a label */}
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
                  <label htmlFor="label-color">
                    Choose a color
                  </label>

                  <div className="color-picker-row">
                    <input
                      id="label-color"
                      type="color"
                      value={color}
                      onChange={(event) =>
                        setColor(event.target.value)
                      }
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

                <button
                  type="submit"
                  className="create-label-button"
                >
                  <Plus size={17} />
                  Create Label
                </button>
              </form>
            </div>
          </details>

          {/* Your labels */}
          <details className="settings-accordion existing-labels">
            <summary className="settings-accordion-trigger">
              <span className="accordion-title">Your labels</span>

              <div className="accordion-right">
                <span className="accordion-count">
                  {labels.length}
                </span>

                <ChevronDown
                  className="accordion-chevron"
                  size={18}
                />
              </div>
            </summary>

            <div className="settings-accordion-content">
              {labels.length === 0 ? (
                <p className="no-labels">
                  No labels created yet.
                </p>
              ) : (
                <div className="label-list">
                  {labels.map((label) => (
                    <div className="label-item" key={label.id}>
                      <div className="label-item-name">
                        <span
                          className="label-color-dot"
                          style={{
                            backgroundColor: label.color,
                          }}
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
