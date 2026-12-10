
import { useState } from 'react'
import { Pencil, Trash2, Check, X } from 'lucide-react'
import './Card.css'

function Card({ card, labels, onUpdateCard, onDeleteCard }) {
  const [isEditing, setIsEditing] = useState(false)

  const [title, setTitle] = useState(card.title)
  const [value, setValue] = useState(card.value)
  const [selectedLabel, setSelectedLabel] = useState(
    card.labelId || ''
  )
  const [error, setError] = useState('')

  const cardLabel = labels.find(
    (label) => label.id === card.labelId
  )

  function handleEdit() {
    setTitle(card.title)
    setValue(card.value)
    setSelectedLabel(card.labelId || '')
    setError('')
    setIsEditing(true)
  }

  function handleSave(event) {
    event.preventDefault()

    const trimmedTitle = title.trim()
    const trimmedValue = value.trim()

    if (!trimmedTitle || !trimmedValue) {
      setError('Please enter both a title and a value.')
      return
    }

    const validLabel = labels.some(
      (label) => label.id === selectedLabel
    )

    onUpdateCard(card.id, {
      title: trimmedTitle,
      value: trimmedValue,
      labelId: validLabel ? selectedLabel : null,
    })

    setError('')
    setIsEditing(false)
  }

  function handleCancel() {
    setTitle(card.title)
    setValue(card.value)
    setSelectedLabel(card.labelId || '')
    setError('')
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <article className="dashboard-card">
        <form className="card-edit-form" onSubmit={handleSave}>
          <div className="form-group">
            <label htmlFor={`edit-title-${card.id}`}>Title</label>

            <input
              id={`edit-title-${card.id}`}
              type="text"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value)
                setError('')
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
                setValue(event.target.value)
                setError('')
              }}
            />
          </div>

          <div className="form-group">
            <label htmlFor={`edit-label-${card.id}`}>Label</label>

            <select
              id={`edit-label-${card.id}`}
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
    )
  }

  return (
    <article className="dashboard-card">
      <div className="card-content">
        <h2>{card.title}</h2>

        <p className="card-value">{card.value}</p>

        {cardLabel && (
          <span
            className="card-label-badge"
            style={{
              backgroundColor: `${cardLabel.color}20`,
              color: cardLabel.color,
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
        >
          <Pencil size={15} />
          Edit
        </button>

        <button
          type="button"
          className="delete-button"
          onClick={() => onDeleteCard(card.id)}
        >
          <Trash2 size={15} />
          Delete
        </button>
      </div>
    </article>
  )
}

export default Card
