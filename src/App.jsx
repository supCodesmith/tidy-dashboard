import { useEffect, useState } from "react";

import "./App.css";

import Header from "./components/Header";
import DashboardForm from "./components/DashboardForm";
import CardGrid from "./components/CardGrid";
import SettingsPanel from "./components/SettingsPanel";

const STORAGE_KEY = "tidy-dashboard-data";

const defaultData = {
  cards: [],
  labels: [],
  theme: "sunset",
  mode: "light",
  fontFamily: "inter",
  fontSize: "medium",
  cardStyle: "classic",
};

function loadSavedData() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) {
      return defaultData;
    }

    const parsedData = JSON.parse(savedData);

    return {
      ...defaultData,
      ...parsedData,
      cards: Array.isArray(parsedData.cards) ? parsedData.cards : [],
      labels: Array.isArray(parsedData.labels) ? parsedData.labels : [],
    };
  } catch (error) {
    console.error("Unable to load saved dashboard data:", error);
    return defaultData;
  }
}

function App() {
  const [savedData] = useState(loadSavedData);

  const [cards, setCards] = useState(savedData.cards);
  const [labels, setLabels] = useState(savedData.labels);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const [theme, setTheme] = useState(savedData.theme);
  const [mode, setMode] = useState(savedData.mode);

  const [fontFamily, setFontFamily] = useState(savedData.fontFamily);
  const [fontSize, setFontSize] = useState(savedData.fontSize);

  const [cardStyle, setCardStyle] = useState(savedData.cardStyle);

  useEffect(() => {
    const dashboardData = {
      cards,
      labels,
      theme,
      mode,
      fontFamily,
      fontSize,
      cardStyle,
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dashboardData));
    } catch (error) {
      console.error("Unable to save dashboard data:", error);
    }
  }, [cards, labels, theme, mode, fontFamily, fontSize, cardStyle]);

  function handleAddCard(cardData) {
    const newCard = {
      id: crypto.randomUUID(),
      ...cardData,
    };

    setCards((previousCards) => [...previousCards, newCard]);
  }

  function handleUpdateCard(cardId, updatedData) {
    setCards((previousCards) =>
      previousCards.map((card) =>
        card.id === cardId ? { ...card, ...updatedData } : card,
      ),
    );
  }

  function handleDeleteCard(cardId) {
    setCards((previousCards) =>
      previousCards.filter((card) => card.id !== cardId),
    );
  }

  function handleAddLabel(labelData) {
    const newLabel = {
      id: crypto.randomUUID(),
      ...labelData,
    };

    setLabels((previousLabels) => [...previousLabels, newLabel]);
  }

  function handleDeleteLabel(labelId) {
    setLabels((previousLabels) =>
      previousLabels.filter((label) => label.id !== labelId),
    );
  }

  function handleImportData(importedData) {
    if (
      !importedData ||
      !Array.isArray(importedData.cards) ||
      !Array.isArray(importedData.labels)
    ) {
      return;
    }

    setCards(importedData.cards);
    setLabels(importedData.labels);

    if (typeof importedData.theme === "string") {
      setTheme(importedData.theme);
    }

    if (["light", "dark"].includes(importedData.mode)) {
      setMode(importedData.mode);
    }

    if (typeof importedData.fontFamily === "string") {
      setFontFamily(importedData.fontFamily);
    }

    if (["small", "medium", "large"].includes(importedData.fontSize)) {
      setFontSize(importedData.fontSize);
    }

    if (
      ["classic", "gradient", "glass", "border"].includes(
        importedData.cardStyle,
      )
    ) {
      setCardStyle(importedData.cardStyle);
    }
  }

  return (
    <div
      className="app-shell"
      data-theme={theme}
      data-mode={mode}
      data-font-family={fontFamily}
      data-font-size={fontSize}
      data-card-style={cardStyle}
    >
      <div className="app">
        <Header onOpenSettings={() => setIsSettingsOpen(true)} />

        <DashboardForm onAddCard={handleAddCard} labels={labels} />

        <CardGrid
          cards={cards}
          labels={labels}
          onUpdateCard={handleUpdateCard}
          onDeleteCard={handleDeleteCard}
          cardStyle={cardStyle}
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
          fontFamily={fontFamily}
          onFontFamilyChange={setFontFamily}
          fontSize={fontSize}
          onFontSizeChange={setFontSize}
          cardStyle={cardStyle}
          onCardStyleChange={setCardStyle}
          cards={cards}
          onImportData={handleImportData}
        />
      )}
    </div>
  );
}

export default App;
