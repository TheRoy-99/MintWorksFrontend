import LocationCard from './LocationCard';

const LOCATION_NAMES = {
    PRODUCER: "Productor",
    BUILDER: "Constructor",
    PROVIDER: "Proveedor",
    DIRECTION: "Consejo de direccion"
};

export default function LocationCardsContainer({ locations, onClickProducer, onClickDirection }) {
  return (
    <div className="location-cards-container">
      {locations.map((card, i) => {
        const handleClick =
          card.name === LOCATION_NAMES.PRODUCER
            ? onClickProducer
            : card.name === LOCATION_NAMES.DIRECTION
            ? onClickDirection
            : null;
            
        return (
          <LocationCard
            key={i}
            name={card.name}
            description={card.description}
            circle={card.circle}
            enabled={card.enabled}
            onClick={handleClick}
          />
        );
      })}
    </div>
  );
}

export { LOCATION_NAMES };
