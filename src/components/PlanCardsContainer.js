import PlanCard from './PlanCard';

export default function PlanCardsContainer({ cards, onContainerClick }) {
  return (
    <div className="plan-cards-container">
      {cards.map((card) => (
        <PlanCard
          key={card.id}
          id={card.id}
          name={card.name}
          type={card.type}
          cost={card.cost}
          description={card.description}
          stars={card.stars}
          status={card.status}
          onContainerClick={onContainerClick}
        />
      ))}
    </div>
  );
}
