import { useState, useEffect } from 'react';
import './App.css';
import LocationCardsContainer, { LOCATION_NAMES } from './components/LocationCardsContainer';
import PlanCardsContainer from './components/PlanCardsContainer';
import { PlayerContainer } from './components/PlayerContainer';
import { getGameState, performAction, performActionWithPlanId } from './services/api';

function App() {
    const [planSupply, setPlanSupply] = useState([]);
    const [players, setPlayers] = useState([]);
    const [coreLocation, setCoreLocation] = useState({});
    const [showRules, setShowRules] = useState(true);
    const [isLoading, setIsLoading] = useState(false);

    const fetchData = async function fetchData() {
        try {
            setIsLoading(true);
            const data = await getGameState();
            setPlanSupply(data.planSupply || []);
            setPlayers(data.players || []);
            setCoreLocation(data.coreLocation || {});
        } catch (error) {
            console.error("Error:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    useEffect(() => {
        if (!showRules) {
            const interval = setInterval(fetchData, 2000);
            return () => clearInterval(interval);
        }
    }, [showRules]);

    const handleProvide = async (planId) => {
        await performActionWithPlanId(planId, 'provider');
        await fetchData();
    };

    const handleBuild = async (planId) => {
        await performActionWithPlanId(planId, 'builder');
        await fetchData();
    };

    const handlePass = async () => {
        await performAction('pass');
        await fetchData();
    };

    const handleMaintenance = async () => {
        await performAction('maintenance');
        await fetchData();
    };

    const handleProducer = async () => {
        await performAction('producer');
        await fetchData();
    };

    const handleDirection = async () => {
        await performAction('direction');
        await fetchData();
    };

    const handleStart = async () => {
        await performAction('start-game');
        await fetchData();
        setShowRules(false);
    };

    const locations = [
        { 
            name: LOCATION_NAMES.PRODUCER, 
            description: "Obtén 2 mentas", 
            circle: buildArrayOfCircles(coreLocation.productCount, coreLocation.productMax, 1), 
            enabled: true 
        },
        { 
            name: LOCATION_NAMES.BUILDER, 
            description: "Construye un plano", 
            circle: buildArrayOfCircles(coreLocation.buildCount, coreLocation.buildMax, 2), 
            enabled: true 
        },
        { 
            name: LOCATION_NAMES.PROVIDER, 
            description: "Obtén un plano del mercado", 
            circle: buildArrayOfCircles(coreLocation.providerCount, coreLocation.providerMax, '*'), 
            enabled: true 
        },
        { 
            name: LOCATION_NAMES.DIRECTION, 
            description: "Obtén una menta y el turno", 
            circle: buildArrayOfCircles(coreLocation.directionCount, coreLocation.directionMax, 1), 
            enabled: true 
        },
        { 
            name: "Mayorista", 
            description: "Compra dos mentas", 
            circle: buildArrayOfCircles(0, 1, 1), 
            enabled: false 
        },
        { 
            name: "Casino", 
            description: "Roba el primer plano del mazo", 
            circle: buildArrayOfCircles(1, 1, 1), 
            enabled: false 
        }
    ];

    return (
        <div className="app-layout">
            {showRules && (
                <div className="rules-modal">
                    <div className="rules-content">
                        <h2>Reglas de MintWorks</h2>
                        <p>Bienvenido a MintWorks. Es un juego de colocación de trabajadores con temática de fábricas de mentas.</p>
                        <ul>
                            <li>Cada jugador inicia con 2 mentas y puede comprar planos.</li>
                            <li>En tu turno puedes:
                                <ul>
                                    <li>Productor: Gana mentas según tu inversión</li>
                                    <li>Constructor: Construye un plano comprado</li>
                                    <li>Proveedor: Obtén un plano del mercado</li>
                                    <li>Consejo de Dirección: Gana menta y mantén el turno</li>
                                </ul>
                            </li>
                            <li>El juego termina cuando un jugador alcanza 7 puntos.</li>
                        </ul>
                        <button className="btn" onClick={handleStart}>
                            Empezar Juego
                        </button>
                    </div>
                </div>
            )}

            {isLoading && <div className="loading-spinner">Cargando...</div>}

            <header className="top-row">
                <div className="left-top">
                    <h3>Mercado de Planos</h3>
                    <PlanCardsContainer cards={planSupply} onContainerClick={handleProvide} />
                </div>

                <div className="right-top">
                    <h3>Locaciones Base</h3>
                    <LocationCardsContainer 
                        locations={locations} 
                        onClickProducer={handleProducer} 
                        onClickDirection={handleDirection} 
                    />
                </div>
            </header>

            <main className="players-section">
                <div className="players-grid">
                    {players.map((player) => (
                        <PlayerContainer
                            key={player.id}
                            name={player.name}
                            stars={player.stars}
                            mints={player.mints}
                            neighborhood={player.neighborhood}
                            current={player.current}
                            first={player.firstPlayer}
                            onContainerClick={handleBuild}
                        />
                    ))}
                </div>
            </main>

            <footer className="game-footer">
                <div className="footer-buttons">
                    <button className="btn btn-pass" onClick={handlePass} disabled={showRules || isLoading}>
                        Pasar de turno
                    </button>
                    <button className="btn btn-maintenance" onClick={handleMaintenance} disabled={showRules || isLoading}>
                        Mantenimiento
                    </button>
                    <button className="btn btn-start" onClick={handleStart} disabled={isLoading}>
                        Empezar juego nuevo
                    </button>
                </div>
            </footer>
        </div>
    );
}

function buildArrayOfCircles(count, max, cost) {
    return Array.from({ length: max }, (_, index) => ({
        enable: index < count,
        cost: cost
    }));
}

export default App;
