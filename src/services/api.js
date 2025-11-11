const API_BASE_URL = "http://localhost:8080/api/mint";

export async function getGameState() {
    const response = await fetch(`${API_BASE_URL}/game-state`);
    if (!response.ok) throw new Error("Error fetching game state");
    return response.json();
}

export async function performActionWithPlanId(planId, action) {
    try {
        const response = await fetch(`${API_BASE_URL}/${action}/${planId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" }
        });

        const data = await response.json();

        if (!response.ok) {
            alert(`${data.message}`);
            return null;
        }
        return data;
    } catch (error) {
        console.error("Error:", error);
        return null;
    }
}

export async function performAction(action) {
    const method = action === 'start-game' ? 'POST' : 'PUT';
    
    try {
        const response = await fetch(`${API_BASE_URL}/${action}`, {
            method: method,
            headers: { "Content-Type": "application/json" }
        });

        const data = await response.json();

        if (!response.ok) {
            alert(`${data.message}`);
            return null;
        }
        return data;
    } catch (error) {
        console.error("Error:", error);
        return null;
    }
}
