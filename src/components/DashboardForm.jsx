
import { useState } from "react";
import "./DashboardForm.css";

function DashboardForm({ onAddCard, labels }) {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [selectedLabel, setSelectedLabel] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedValue = value.trim();

    if (!trimmedTitle || !trimmedValue) {
      setError("Please enter both a title and a value.");
      return;
    }

    onAddCard({
      title: trimmedTitle,
      value: trimmedValue,
      labelId: selectedLabel || null,
    });

    setTitle("");
    setValue("");
    setSelectedLabel("");
    setError("");
  }

  function handleInputChange(setter, newValue) {
    setter(newValue);

    if (error) {
      setError("");
    }
  }

  return (
    <form className="dashboard-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <h2>Create a card</h2>
        <p>Add something worth keeping track of.</p>
      </div>

      <div className="form-group">
        <label htmlFor="card-title">Title</label>
        <input
          id="card-title"
          type="text"
          placeholder="e.g. Total Sales"
          value={title}
          onChange={(event) =>
            handleInputChange(setTitle, event.target.value)
          }
        />
      </div>

      <div className="form-group">
        <label htmlFor="card-value">Value</label>
        <input
          id="card-value"
          type="text"
          placeholder="e.g. ₹25,000"
          value={value}
          onChange={(event) =>
            handleInputChange(setValue, event.target.value)
          }
        />
      </div>

      <div className="form-group">
        <label htmlFor="card-label">Label</label>
        <select
          id="card-label"
          value={selectedLabel}
          onChange={(event) => setSelectedLabel(event.target.value)}
        >
          <option value="">No label</option>

          {labels.map((label) => (
            <option key={label.id} value={label.id}>
              {label.name}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className="add-card-button">
        <span>+</span>
        Add Card
      </button>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

export default DashboardForm;
