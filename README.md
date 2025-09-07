# 4-Band Resistor Color Code Quiz

## Features
- Practice reading 4-band resistor color codes
- Enter resistance value and tolerance limits for each question
- Interactive UI with color band tooltips
- Instant feedback and scoring

## Prerequisites
- Node.js
- npm

## Installation
```bash
npm install
```

## Usage
- Start the server: `node server.js`
- For development with auto reload: `npm run devStart`
- Open your browser and go to: [http://localhost:3000](http://localhost:3000)

## Project Structure
- `server.js` - Express server for static frontend
- `public/` - Static frontend (HTML, CSS, JS)
- `package.json` - Project dependencies

## How It Works
- Select the number of questions to play
- For each question, a resistor with four color bands is displayed
- Enter the resistance value and select its unit (Ω, kΩ, MΩ)
- Calculate and enter the upper and lower resistance limits based on the tolerance band
- Receive feedback and see your score at the end