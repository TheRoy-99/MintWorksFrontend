export default function PlanCard({id, name, type, cost, description, stars, status, onContainerClick }) {

  const renderStars = () => {
    return "⭐".repeat(stars);
  };

  const renderCoins = () => {
    return [...Array(cost)].map((_, i) => (
      <span key={i} className="coin"></span>
    ));
  };

  const handleClick = () => {
    onContainerClick(id);
  };

  return (
    <div className="plan-card" onClick={handleClick} style={{ cursor: "pointer" }}>
      <div className="card-header">
        <h2 className="card-title">{name}</h2>
      </div>

      <div className="card-info">
        <p><span className="label">Tipo:</span> {type}</p>
        <p className="card-price"><span className="label"></span> {renderCoins()}</p>
      </div>
    
      <span className={`card-status ${status}`}>{status}</span>

      <div className="card-stars">
        {renderStars()}
      </div>

      <p className="card-comment">{description}</p>
    </div>
  );
}
