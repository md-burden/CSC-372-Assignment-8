/**
 * Name: Matthew Burden
 * Date: November 14, 2025
 * CSC 372-01
 * 
 * This component determines and displays the winner of the Rock, Paper, Scissors game. It updates the score
 * based on the outcome and provides a button to reset the game for another round.
 */

import { use, useEffect } from "react";
import './style.css';
function WinnerComponent(properties) {

    const getWinnerText = () => {
        if (properties.playerThrow === -1 || properties.computerThrow === -1 || !properties.gameComplete) {
            return "Game in progress...";
        }

        if (properties.playerThrow === properties.computerThrow) {
            return "It's a Tie!";
        }

        const win_state_map = {
            0: {
                1: "Computer Wins! Paper covers Rock!",
                2: "Player Wins! Rock crushes Scissors!"
            },
            1: {
                0: "Player Wins! Paper covers Rock!",
                2: "Computer Wins! Scissors cut Paper!"
            },
            2: {
                0: "Computer Wins! Rock crushes Scissors!",
                1: "Player Wins! Scissors cut Paper!"
            }
        }

        return win_state_map[properties.playerThrow][properties.computerThrow];
    }

    const resetGame = () => {
        properties.setPlayerThrow(-1);
        properties.setComputerThrow(-1);
        properties.setGameComplete(false);
    }

    useEffect(() => {
        if (properties.gameComplete && properties.playerThrow !== -1 && properties.computerThrow !== -1) {
            if (properties.playerThrow === properties.computerThrow) {
                properties.setScore({ ...properties.score, ties: properties.score['ties'] + 1 });
            } else if ((properties.playerThrow + 1) % 3 === properties.computerThrow) {
                properties.setScore({ ...properties.score, losses: properties.score['losses'] + 1 });
            } else {
                properties.setScore({ ...properties.score, wins: properties.score['wins'] + 1 });
            }
        }
    }, [properties.gameComplete]);

    return (
        <>
            <div id="winner-container">
                <h2 id="winner-text">{getWinnerText()}</h2>
                <p id="score">Wins: {properties.score['wins']} | Losses: {properties.score['losses']} | Ties: {properties.score['ties']}</p>
                {properties.gameComplete &&
                    <button id="reset-button" onClick={resetGame}>Play Again</button>
                }
            </div>
        </>
    );
}

export default WinnerComponent;