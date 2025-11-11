import PlanCardsContainer from './PlanCardsContainer';

export const PlayerContainer = ({name, stars, mints, neighborhood, current, first, onContainerClick}) => {
  return (
    <div className={`player-container ${current ? "current-player" : ""}`}>
      <div className="player-header">
        <div className={`player-name ${first ? "first-player" : ""}`}>
          {name} {first && <span>(Jugador Inicial)</span>}
        </div>

        <div className="player-stars">{stars} ⭐</div>

        <div className="player-money">
          {mints} <span className="coin"></span>
        </div>
      </div>

      <PlanCardsContainer cards={neighborhood} onContainerClick={onContainerClick}/>
    </div>
  );
}
