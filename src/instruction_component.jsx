/**
 * Name: Matthew Burden
 * Date: November 14, 2025
 * CSC 372-01
 * 
 * This component provides instructions for playing the Rock, Paper, Scissors game. It listens for
 * specific key presses to allow the player to make their throw, select a random throw,
 * or reset the game. It also allows the player to use their mouse to select their throw.
 */

import { use, useEffect } from "react";
import './style.css';

function InstructionsComponent(properties) {
    
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === '1' && properties.playerThrow === -1) {
                properties.setPlayerThrow(0); // Rock
            } else if (event.key === '2' && properties.playerThrow === -1) {
                properties.setPlayerThrow(1); // Paper
            } else if (event.key === '3' && properties.playerThrow === -1) {
                properties.setPlayerThrow(2); // Scissors
            } else if (event.key === '4' && properties.playerThrow === -1) {
                properties.setPlayerThrow(Math.floor(Math.random() * 3));
            } else if (event.key === '5') {
                if (properties.gameComplete) {
                    properties.setPlayerThrow(-1);
                    properties.setComputerThrow(-1);
                    properties.setGameComplete(false);
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [properties.playerThrow, properties.gameComplete]);

    return (
        <>
            <div id="instructions">
                <h2>How to Play</h2>
                <ul>
                    <li>Click on an option to start or:</li>
                    <li><strong>1</strong> - Rock</li>
                    <li><strong>2</strong> - Paper</li>
                    <li><strong>3</strong> - Scissors</li>
                    <li><strong>4</strong> - Select Randomly</li>
                    <li><strong>5</strong> - Reset Game</li>
                </ul>
                <hr />
            </div>
        </>
    )
}

export default InstructionsComponent;