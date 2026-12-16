
import {
  Search,
  X,
  SlidersHorizontal,
  Check,
  Download,
  Trash2,
  CheckSquare,
} from "lucide-react";

import Card from "./Card";
import EmptyState from "./EmptyState";
import HoldButton from "./HoldButton/HoldButton";
import "./CardGrid.css";

function CardGrid({
  cards,
  totalCards,
  labels,
  onUpdateCard,
  onDeleteCard,
  cardStyle,
  searchQuery,
  onSearchChange,
  selectedLabel,
  onLabelChange,
  onClearFilters,
  selectedCardIds,
  onToggleCardSelection,
  onSelectVisibleCards,
  onClearSelection,
  onDeleteSelectedCards,
  onDownloadSelectedCards,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== "" || selectedLabel !== "all";

  const visibleCardIds = cards.map((card) => card.id);
  const selectedCount = selectedCardIds.length;

  const allVisibleSelected =
    visibleCardIds.length > 0 &&
    visibleCardIds.every((id) => selectedCardIds.includes(id));

  return (
    <section className="dashboard-content">
      <div className="card-toolbar">
        <div className="card-toolbar-heading">
          <div>
            <h2>Your cards</h2>
            <p>
              {cards.length === totalCards
                ? `${totalCards} ${totalCards === 1 ? "card" : "cards"} in your workspace`
                : `Showing ${cards.length} of ${totalCards} cards`}
            </p>
          </div>
        </div>

        {totalCards > 0 && (
          <div className="card-filters">
            <div className="search-wrapper">
              <Search size={17} />

              <input
                type="search"
                placeholder="Search your cards..."
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                aria-label="Search cards by title or value"
              />

              {searchQuery && (
                <button
                  type="button"
                  className="clear-search-button"
                  onClick={() => onSearchChange("")}
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="label-filter-wrapper">
              <SlidersHorizontal size={16} />

              <select
                value={selectedLabel}
                onChange={(event) => onLabelChange(event.target.value)}
                aria-label="Filter cards by label"
              >
                <option value="all">All labels</option>
                <option value="unlabeled">No label</option>

                {labels.map((label) => (
                  <option key={label.id} value={label.id}>
                    {label.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {selectedCount > 0 && (
        <div className="selection-toolbar">
          <div className="selection-info">
            <span className="selection-count-icon">
              <Check size={15} />
            </span>

            <div>
              <strong>{selectedCount} selected</strong>
              <span>Cards ready for action</span>
            </div>
          </div>

          <div className="selection-actions">
            <button
              type="button"
              className="selection-action-button"
              onClick={() => onSelectVisibleCards(visibleCardIds)}
            >
              <CheckSquare size={16} />
              {allVisibleSelected ? "Deselect visible" : "Select visible"}
            </button>

            <button
              type="button"
              className="selection-action-button"
              onClick={onDownloadSelectedCards}
            >
              <Download size={16} />
              Download
            </button>

            <HoldButton
              className="bulk-hold-delete"
              size="sm"
              holdTime={1200}
              backgroundColor="var(--surface)"
              fillColor="var(--danger)"
              textColor="var(--danger)"
              fillTextColor="#ffffff"
              icon={<Trash2 size={15} />}
              onHold={onDeleteSelectedCards}
            >
              Hold to delete ({selectedCount})
            </HoldButton>

            <button
              type="button"
              className="selection-clear-button"
              onClick={onClearSelection}
              aria-label="Clear selection"
              title="Clear selection"
            >
              <X size={17} />
            </button>
          </div>
        </div>
      )}

      {totalCards === 0 ? (
        <EmptyState />
      ) : cards.length === 0 ? (
        <div className="no-search-results">
          <div className="no-results-icon">
            <Search size={24} />
          </div>

          <h3>No matching cards</h3>

          <p>
            {hasActiveFilters
              ? "Try another search or change your filters."
              : "Your filters are hiding all your cards."}
          </p>

          <button type="button" onClick={onClearFilters}>
            <X size={15} />
            Clear filters
          </button>
        </div>
      ) : (
        <section className="card-grid">
          {cards.map((card) => (
            <Card
              key={card.id}
              card={card}
              labels={labels}
              onUpdateCard={onUpdateCard}
              onDeleteCard={onDeleteCard}
              cardStyle={cardStyle}
              isSelected={selectedCardIds.includes(card.id)}
              onToggleSelection={onToggleCardSelection}
            />
          ))}
        </section>
      )}
    </section>
  );
}

export default CardGrid;
