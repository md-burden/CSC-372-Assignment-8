/**
 * Name: Matthew Burden
 * Date: November 14, 2025
 * CSC 372-01
 * 
 * This component displays the computer's throw in the Rock, Paper, Scissors game. It shows a question mark
 * image while the computer is "thinking" and then reveals the computer's actual throw after 3 seconds.
 */
import { use, useEffect } from "react";
import './style.css'

function CompThrowComponent(properties) {
    const comp_images = ["images/rock.PNG", "images/paper.PNG", "images/scissors.PNG"];
    const comp_names = ["Rock", "Paper", "Scissors"];


    const getImage = () => {
        if (properties.computerThrow === -1) {
            return "images/question-mark.PNG";
        }

        return comp_images[properties.computerThrow];
    }

    const getAltText = () => {
        if (properties.computerThrow === -1) {
            return "Question mark";
        }

        return comp_names[properties.computerThrow];
    }


    useEffect(() => {
        if (properties.computerThrow === -1 && properties.playerThrow !== -1) {
            let count = 0;
            const tick = setInterval(() => {
                count++;
                properties.setComputerThrow(Math.floor(Math.random() * 3));
                if (count >= 6) {
                    properties.setGameComplete(true);
                    clearInterval(tick);
                }
            }, 500);

            return () => clearInterval(tick);
        }
    }, [properties.playerThrow]);


    return (
        <>
            <div id="computer">
                <h3 id="computer">Computer</h3>
            </div>
            <div id="computer-choice">
                <img className={properties.gameComplete && properties.computerThrow >= 0 ? "comp-selected" : "not-selected"} src={getImage()} alt={getAltText()} />
            </div>
        </>
    )
}

export default CompThrowComponent;