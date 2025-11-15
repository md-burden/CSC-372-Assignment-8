# Rock, Paper, Scissors Game

**Name:** Matthew Burden
**Date:** November 14, 2025
**Course:** CSC 372-01

## Demo Link:

[CSC-372-01-A8.mp4](https://uncg-my.sharepoint.com/:v:/g/personal/mdburden_uncg_edu/IQBgElexX0N9RKrI_l3EcxuHAV03-pI1jg7efvv8Y4PacZ8?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&e=cpf7J2)

## Setup Instructions

### Installation

1. **Clone or download the repository**

   ```bash
   cd CSC-372-Assignment-8
   ```
2. **Install dependencies**

   ```bash
   npm install
   ```
3. **Run the development server**

   ```bash
   npm run dev
   ```
4. **Open in browser**

   - Navigate to the URL shown in terminal (typically `http://localhost:5173`)

## Implementation Summary

### Component Architecture

The application is structured using React functional components with hooks:

1. **App.jsx** - Main container managing game state (player throw, computer throw, game completion, score)
2. **InstructionsComponent** - Displays game controls and handles keyboard event listeners using `useEffect`
3. **PlayerThrowComponent** - Shows player's choice options with click handlers and visual selection feedback
4. **CompThrowComponent** - Manages computer's throw animation using `setInterval` in `useEffect`, cycles through random choices for 3 seconds
5. **WinnerComponent** - Determines game outcome and updates score via `useEffect` when game completes

### Key Technical Implementations

- **State Management**: React `useState` hooks for game state, with props passed down to child components
- **Side Effects**: `useEffect` hooks for:
  - Keyboard event listeners with proper cleanup
  - Computer animation intervals with cleanup
  - Score calculation triggered by game completion
- **Event Handling**: Keydown listeners to capture current state
- **CSS Styling**: Dynamic class application based on game state (`.selected`, `.comp-selected`, `.not-selected`)

### Game Flow

1. Player selects throw (keyboard or click) → sets `playerThrow` state
2. Computer animation starts via `useEffect` → cycles random throws every 500ms
3. After 6 (3 seconds) iterations → sets `gameComplete` to `true`
4. `WinnerComponent` calculates outcome → updates score
5. Player can reset with button or keyboard (5)
