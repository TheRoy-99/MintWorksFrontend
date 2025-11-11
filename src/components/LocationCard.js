export default function LocationCard({ name, description, circle, enabled, onClick }) {
  const isClickable = onClick !== null && onClick !== undefined;

  return (
    <div 
      className={`location-card ${isClickable ? "location-card-pointer" : ""}`} 
      onClick={isClickable ? onClick : undefined}
    >
      <div className="location-content">
        <h3 className="location-title">{name}</h3>
        <p className="location-description">{description}</p>
      </div>
      {!enabled ? (
        <p>No disponible</p>
      ) : (
        <div className="location-circles">
          {circle.map((c, i) => (
            <div
              key={i}
              className={`circle ${!c.enable ? "active" : "inactive"}`}
            >
              {c.cost}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
