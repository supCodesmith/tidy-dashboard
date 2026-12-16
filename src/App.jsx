
import { useEffect, useState } from "react";

import "./App.css";

import Header from "./components/Header";
import DashboardForm from "./components/DashboardForm";
import CardGrid from "./components/CardGrid";
import SettingsPanel from "./components/SettingsPanel";
import Dither from "./components/Dither/Dither";

const STORAGE_KEY = "tidy-dashboard-data";

const validFonts = [
  "geist",
  "manrope",
  "space-grotesk",
  "plus-jakarta",
  "dm-sans",
];

const defaultData = {
  cards: [],
  labels: [],
  theme: "sunset",
  mode: "light",
  fontFamily: "geist",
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
      fontFamily: validFonts.includes(parsedData.fontFamily)
        ? parsedData.fontFamily
        : "geist",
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

  // Search and filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLabel, setSelectedLabel] = useState("all");

  // Multi-selection state
  const [selectedCardIds, setSelectedCardIds] = useState([]);

  // Filter cards
  const query = searchQuery.trim().toLowerCase();

  const filteredCards = cards.filter((card) => {
    const title = String(card.title ?? "").toLowerCase();
    const value = String(card.value ?? "").toLowerCase();

    const matchesSearch =
      query === "" || title.includes(query) || value.includes(query);

    const matchesLabel =
      selectedLabel === "all" ||
      (selectedLabel === "unlabeled" && !card.labelId) ||
      card.labelId === selectedLabel;

    return matchesSearch && matchesLabel;
  });

  // Save dashboard data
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

  // Add card
  function handleAddCard(cardData) {
    const newCard = {
      id: crypto.randomUUID(),
      ...cardData,
    };

    setCards((previousCards) => [...previousCards, newCard]);
  }

  // Update card
  function handleUpdateCard(cardId, updatedData) {
    setCards((previousCards) =>
      previousCards.map((card) =>
        card.id === cardId ? { ...card, ...updatedData } : card,
      ),
    );
  }

  // Delete one card
  function handleDeleteCard(cardId) {
    setCards((previousCards) =>
      previousCards.filter((card) => card.id !== cardId),
    );

    setSelectedCardIds((previousIds) =>
      previousIds.filter((id) => id !== cardId),
    );
  }

  // Toggle one card's selection
  function handleToggleCardSelection(cardId) {
    setSelectedCardIds((previousIds) =>
      previousIds.includes(cardId)
        ? previousIds.filter((id) => id !== cardId)
        : [...previousIds, cardId],
    );
  }

  // Select all currently visible cards
  function handleSelectVisibleCards(cardIds) {
    setSelectedCardIds((previousIds) => {
      const allVisibleSelected = cardIds.every((id) =>
        previousIds.includes(id),
      );

      if (allVisibleSelected) {
        return previousIds.filter((id) => !cardIds.includes(id));
      }

      return [...new Set([...previousIds, ...cardIds])];
    });
  }

  // Clear every selection
  function handleClearSelection() {
    setSelectedCardIds([]);
  }

  // Delete selected cards
  function handleDeleteSelectedCards() {
    if (selectedCardIds.length === 0) return;

    const idsToDelete = [...selectedCardIds];

    setCards((previousCards) =>
      previousCards.filter(
        (card) => !idsToDelete.includes(card.id),
      ),
    );

    setSelectedCardIds([]);
  }


  // Download selected cards as JSON
  function handleDownloadSelectedCards() {
    const selectedCards = cards.filter((card) =>
      selectedCardIds.includes(card.id),
    );

    if (selectedCards.length === 0) return;

    const exportData = {
      exportedAt: new Date().toISOString(),
      cards: selectedCards,
    };

    const file = new Blob(
      [JSON.stringify(exportData, null, 2)],
      { type: "application/json" },
    );

    const downloadUrl = URL.createObjectURL(file);
    const link = document.createElement("a");

    link.href = downloadUrl;
    link.download = `tidy-selected-cards-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(downloadUrl);
  }

  // Add label
  function handleAddLabel(labelData) {
    const newLabel = {
      id: crypto.randomUUID(),
      ...labelData,
    };

    setLabels((previousLabels) => [...previousLabels, newLabel]);
  }

  // Delete label
  function handleDeleteLabel(labelId) {
    setLabels((previousLabels) =>
      previousLabels.filter((label) => label.id !== labelId),
    );
  }

  // Import backup data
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
    setSelectedCardIds([]);

    if (typeof importedData.theme === "string") {
      setTheme(importedData.theme);
    }

    if (["light", "dark"].includes(importedData.mode)) {
      setMode(importedData.mode);
    }

    if (validFonts.includes(importedData.fontFamily)) {
      setFontFamily(importedData.fontFamily);
    } else {
      setFontFamily("geist");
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

    setSearchQuery("");
    setSelectedLabel("all");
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
      <div className="dither-background">
        <Dither
          waveColor={mode === "light" ? [0.08, 0.08, 0.08] : [0.95, 0.95, 0.95]}
          backgroundColor={
            mode === "light" ? [0.95, 0.95, 0.95] : [0.04, 0.04, 0.04]
          }
          mouseRadius={0.12}
          mouseStrength={0.9}
          enableMouseInteraction={true}
        />
      </div>

      <div className="app">
        <Header onOpenSettings={() => setIsSettingsOpen(true)} theme={theme} />

        <DashboardForm onAddCard={handleAddCard} labels={labels} />

        <CardGrid
          cards={filteredCards}
          totalCards={cards.length}
          labels={labels}
          onUpdateCard={handleUpdateCard}
          onDeleteCard={handleDeleteCard}
          cardStyle={cardStyle}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedLabel={selectedLabel}
          onLabelChange={setSelectedLabel}
          onClearFilters={() => {
            setSearchQuery("");
            setSelectedLabel("all");
          }}
          selectedCardIds={selectedCardIds}
          onToggleCardSelection={handleToggleCardSelection}
          onSelectVisibleCards={handleSelectVisibleCards}
          onClearSelection={handleClearSelection}
          onDeleteSelectedCards={handleDeleteSelectedCards}
          onDownloadSelectedCards={handleDownloadSelectedCards}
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
