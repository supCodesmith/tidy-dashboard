
import { useState } from 'react'

import './App.css'

import Header from './components/Header'
import DashboardForm from './components/DashboardForm'
import CardGrid from './components/CardGrid'
import SettingsPanel from './components/SettingsPanel'

function App() {
  const [cards, setCards] = useState([])
  const [labels, setLabels] = useState([])
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  // Appearance preferences
  const [theme, setTheme] = useState('sunset')
  const [mode, setMode] = useState('light')

  function handleAddCard(cardData) {
    const newCard = {
      id: crypto.randomUUID(),
      ...cardData,
    }

    setCards((previousCards) => [
      ...previousCards,
      newCard,
    ])
  }

  function handleUpdateCard(cardId, updatedData) {
    setCards((previousCards) =>
      previousCards.map((card) =>
        card.id === cardId
          ? { ...card, ...updatedData }
          : card
      )
    )
  }

  function handleDeleteCard(cardId) {
    setCards((previousCards) =>
      previousCards.filter((card) => card.id !== cardId)
    )
  }

  function handleAddLabel(labelData) {
    const newLabel = {
      id: crypto.randomUUID(),
      ...labelData,
    }

    setLabels((previousLabels) => [
      ...previousLabels,
      newLabel,
    ])
  }

  function handleDeleteLabel(labelId) {
    setLabels((previousLabels) =>
      previousLabels.filter((label) => label.id !== labelId)
    )
  }

  return (
    <div
      className="app-shell"
      data-theme={theme}
      data-mode={mode}
    >
      <div className="app">
        <Header
          onOpenSettings={() => setIsSettingsOpen(true)}
        />

        <DashboardForm
          onAddCard={handleAddCard}
          labels={labels}
        />

        <CardGrid
          cards={cards}
          labels={labels}
          onUpdateCard={handleUpdateCard}
          onDeleteCard={handleDeleteCard}
        />
      </div>

      {isSettingsOpen && (
        <SettingsPanel
          labels={labels}
          onAddLabel={handleAddLabel}
          onDeleteLabel={handleDeleteLabel}
          onClose={() => setIsSettingsOpen(false)}
          theme={theme}
          onThemeChange={setTheme}
          mode={mode}
          onModeChange={setMode}
        />
      )}
    </div>
  )
}

export default App
