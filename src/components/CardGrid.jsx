
import Card from './Card'
import EmptyState from './EmptyState'
import './CardGrid.css'

function CardGrid({
  cards,
  labels,
  onUpdateCard,
  onDeleteCard,
  cardStyle,
}) {
  if (cards.length === 0) {
    return <EmptyState />
  }

  return (
    <section className="card-grid">
      {cards.map((card) => (
        <Card
          key={card.id}
          card={card}
          labels={labels}
          onUpdateCard={onUpdateCard}
          onDeleteCard={onDeleteCard}
          cardStyle={cardStyle}
        />
      ))}
    </section>
  )
}

export default CardGrid
