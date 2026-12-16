
import { useState } from "react";
import {
  Pencil,
  Trash2,
  Check,
  X,
} from "lucide-react";

import HoldButton from "./HoldButton/HoldButton";
import "./Card.css";

const cardStyleOptions = [
  { id: "", name: "Use dashboard default" },
  { id: "classic", name: "Classic" },
  { id: "gradient", name: "Gradient" },
  { id: "glass", name: "Glass" },
  { id: "border", name: "Accent Border" },
];

function Card({
  card,
  labels,
  onUpdateCard,
  onDeleteCard,
  cardStyle = "classic",
  isSelected = false,
  onToggleSelection,
}) {
  const [isEditing, setIsEditing] = useState(false);

  const [title, setTitle] = useState(card.title);
  const [value, setValue] = useState(card.value);
  const [selectedLabel, setSelectedLabel] = useState(card.labelId || "");
  const [selectedCardStyle, setSelectedCardStyle] = useState(
    card.cardStyle || "",
  );
  const [error, setError] = useState("");

  const cardLabel = labels.find(
    (label) => label.id === card.labelId,
  );

  const activeCardStyle = card.cardStyle || cardStyle;
  const previewCardStyle = selectedCardStyle || cardStyle;

  const cardClassName = [
    "dashboard-card",
    `card-style-${activeCardStyle}`,
    isSelected ? "card-selected" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const editCardClassName = `dashboard-card card-style-${previewCardStyle}`;

  function handleEdit() {
    setTitle(card.title);
    setValue(card.value);
    setSelectedLabel(card.labelId || "");
    setSelectedCardStyle(card.cardStyle || "");
    setError("");
    setIsEditing(true);
  }

  function handleSave(event) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedValue = value.trim();

    if (!trimmedTitle || !trimmedValue) {
      setError("Please enter both a title and a value.");
      return;
    }

    const validLabel = labels.some(
      (label) => label.id === selectedLabel,
    );

    onUpdateCard(card.id, {
      title: trimmedTitle,
      value: trimmedValue,
      labelId: validLabel ? selectedLabel : null,
      cardStyle: selectedCardStyle || null,
    });

    setError("");
    setIsEditing(false);
  }

  function handleCancel() {
    setTitle(card.title);
    setValue(card.value);
    setSelectedLabel(card.labelId || "");
    setSelectedCardStyle(card.cardStyle || "");
    setError("");
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <article className={editCardClassName}>
        <form className="card-edit-form" onSubmit={handleSave}>
          <div className="card-edit-heading">
            <span className="card-edit-indicator" />
            <span>Edit card</span>
          </div>

          <div className="form-group">
            <label htmlFor={`edit-title-${card.id}`}>Title</label>
            <input
              id={`edit-title-${card.id}`}
              type="text"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                setError("");
              }}
            />
          </div>

          <div className="form-group">
            <label htmlFor={`edit-value-${card.id}`}>Value</label>
            <input
              id={`edit-value-${card.id}`}
              type="text"
              value={value}
              onChange={(event) => {
                setValue(event.target.value);
                setError("");
              }}
            />
          </div>

          <div className="form-group">
            <label htmlFor={`edit-label-${card.id}`}>Label</label>
            <select
              id={`edit-label-${card.id}`}
              value={selectedLabel}
              onChange={(event) =>
                setSelectedLabel(event.target.value)
              }
            >
              <option value="">No label</option>

              {labels.map((label) => (
                <option key={label.id} value={label.id}>
                  {label.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor={`edit-card-style-${card.id}`}>
              Card appearance
            </label>
            <select
              id={`edit-card-style-${card.id}`}
              value={selectedCardStyle}
              onChange={(event) =>
                setSelectedCardStyle(event.target.value)
              }
            >
              {cardStyleOptions.map((style) => (
                <option
                  key={style.id || "default"}
                  value={style.id}
                >
                  {style.name}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p className="card-error" role="alert">
              {error}
            </p>
          )}

          <div className="card-actions">
            <button type="submit" className="save-button">
              <Check size={16} />
              Save
            </button>

            <button
              type="button"
              className="cancel-button"
              onClick={handleCancel}
            >
              <X size={16} />
              Cancel
            </button>
          </div>
        </form>
      </article>
    );
  }

  return (
    <article className={cardClassName}>
      <div className="card-decoration" aria-hidden="true" />

      <button
        type="button"
        className={`card-select-button ${isSelected ? "is-checked" : ""}`}
        onClick={() => onToggleSelection(card.id)}
        aria-label={
          isSelected
            ? `Deselect ${card.title}`
            : `Select ${card.title}`
        }
        aria-pressed={isSelected}
      >
        {isSelected && <Check size={15} strokeWidth={3} />}
      </button>

      <div className="card-content">
        <div className="card-heading-row">
          <span className="card-indicator" />
          <h2>{card.title}</h2>
        </div>

        <p className="card-value">{card.value}</p>

        {cardLabel && (
          <span
            className="card-label-badge"
            style={{
              backgroundColor: `${cardLabel.color}20`,
              color: cardLabel.color,
              borderColor: `${cardLabel.color}35`,
            }}
          >
            {cardLabel.name}
          </span>
        )}
      </div>

      <div className="card-actions">
        <button
          type="button"
          className="edit-button"
          onClick={handleEdit}
          aria-label={`Edit ${card.title}`}
        >
          <Pencil size={15} />
          Edit
        </button>

        <HoldButton
          className="card-hold-delete"
          size="sm"
          holdTime={1200}
          backgroundColor="var(--surface)"
          fillColor="var(--danger)"
          textColor="var(--danger)"
          fillTextColor="#ffffff"
          icon={<Trash2 size={15} />}
          onHold={() => onDeleteCard(card.id)}
        />
      </div>
    </article>
  );
}

export default Card;
