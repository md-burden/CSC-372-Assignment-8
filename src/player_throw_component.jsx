/**
 * Name: Matthew Burden
 * Date: November 14, 2025
 * CSC 372-01
 * 
 * This component allows the player to select their throw (Rock, Paper, or Scissors)
 * using mouse clicks. It highlights the selected throw.
 */
import './style.css'
function PlayerThrowComponent(properties) {

    const doPlayerThrow = (index) => {
        if (properties.playerThrow === -1) {
            properties.setPlayerThrow(index);
        }
    }


    return (
        <>
            <div id="player">
                <h3 id="player">Player</h3>
            </div>
            <div id="player-choices">
                <img className={properties.playerThrow === 0 ? "selected" : "not-selected"} onClick={() => doPlayerThrow(0)} src="images/rock.PNG" alt="Rock"></img>
                <img className={properties.playerThrow === 1 ? "selected" : "not-selected"} onClick={() => doPlayerThrow(1)} src="images/paper.PNG" alt="Paper"></img>
                <img className={properties.playerThrow === 2 ? "selected" : "not-selected"} onClick={() => doPlayerThrow(2)} src="images/scissors.PNG" alt="Scissors"></img>
            </div>
        </>
    );
}

export default PlayerThrowComponent;