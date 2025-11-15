/**
 * Name: Matthew Burden
 * Date: November 14, 2025
 * CSC 372-01
 * 
 * This is the main application component that integrates all other components
 * to create a functional Rock, Paper, Scissors game. It manages the state of
 * the player's and computer's throws, the game completion status, and the score.
 */

import { useState } from "react";
import InstructionsComponent from "./instruction_component.jsx";
import PlayerThrowComponent from "./player_throw_component.jsx";
import CompThrowComponent from "./comp_throw_component.jsx";
import WinnerComponent from "./winner_component.jsx";

function App() {
    const [playerThrow, setPlayerThrow] = useState(-1);
    const [computerThrow, setComputerThrow] = useState(-1);
    const [gameComplete, setGameComplete] = useState(false);
    const [score, setScore] = useState({ wins: 0, losses: 0, ties: 0 });


    return (
        <>
            {/* Instructions Component */}
            <InstructionsComponent playerThrow={playerThrow}
                gameComplete={gameComplete}
                setPlayerThrow={setPlayerThrow}
                setComputerThrow={setComputerThrow}
                setGameComplete={setGameComplete} />

            {/* Player Throw Component */}
            <PlayerThrowComponent playerThrow={playerThrow}
                setPlayerThrow={setPlayerThrow} />

            {/* Computer Throw Component */}
            <CompThrowComponent computerThrow={computerThrow}
                playerThrow={playerThrow}
                gameComplete={gameComplete}
                setComputerThrow={setComputerThrow}
                setGameComplete={setGameComplete} />

            {/* Winner Component */}
            <WinnerComponent playerThrow={playerThrow}
                computerThrow={computerThrow}
                gameComplete={gameComplete}
                score={score}
                setPlayerThrow={setPlayerThrow}
                setComputerThrow={setComputerThrow}
                setGameComplete={setGameComplete}
                setScore={setScore}
            />
        </>
    );
}

export default App;