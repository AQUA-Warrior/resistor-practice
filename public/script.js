document.addEventListener('DOMContentLoaded', () => {
    const startMenu = document.getElementById('start-menu');
    const gameUI = document.getElementById('game-ui');
    const scoreScreen = document.getElementById('score-screen');

    const startBtn = document.getElementById('start-btn');
    const numQuestionsSelect = document.getElementById('num-questions');

    const questionTitle = document.getElementById('question-title');
    const resistorBody = document.getElementById('resistor-body');
    
    const resistanceInput = document.getElementById('resistance-value');
    const unitSelect = document.getElementById('resistance-unit');
    const upperLimitInput = document.getElementById('upper-limit');
    const upperUnitSelect = document.getElementById('upper-unit');
    const lowerLimitInput = document.getElementById('lower-limit');
    const lowerUnitSelect = document.getElementById('lower-unit');

    const submitBtn = document.getElementById('submit-btn');
    const feedbackDiv = document.getElementById('feedback');
    const scoreText = document.getElementById('score-text');
    const restartBtn = document.getElementById('restart-btn');
    const nextBtn = document.getElementById('next-btn');

    const COLORS = {
        black:  { value: 0, hex: '#000000' },
        brown:  { value: 1, hex: '#a52a2a' },
        red:    { value: 2, hex: '#ff0000' },
        orange: { value: 3, hex: '#ffa500' },
        yellow: { value: 4, hex: '#ffff00' },
        green:  { value: 5, hex: '#008000' },
        blue:   { value: 6, hex: '#0000ff' },
        violet: { value: 7, hex: '#ee82ee' },
        grey:   { value: 8, hex: '#808080' },
        white:  { value: 9, hex: '#ffffff' },
    };

    const MULTIPLIERS = {
        black:  { value: 1,         hex: '#000000' },
        brown:  { value: 10,        hex: '#a52a2a' },
        red:    { value: 100,       hex: '#ff0000' },
        orange: { value: 1000,      hex: '#ffa500' },
        yellow: { value: 10000,     hex: '#ffff00' },
        green:  { value: 100000,    hex: '#008000' },
        blue:   { value: 1000000,   hex: '#0000ff' },
        violet: { value: 10000000,  hex: '#ee82ee' },
    };
    
    const TOLERANCES = {
        gold:   { value: 0.05, hex: '#ffd700' },
        silver: { value: 0.10, hex: '#c0c0c0' },
    };
    
    const COLOR_NAMES = Object.keys(COLORS);
    const MULTIPLIER_NAMES = Object.keys(MULTIPLIERS);
    const TOLERANCE_NAMES = Object.keys(TOLERANCES);

    let totalQuestions = 0;
    let currentQuestion = 0;
    let score = 0;
    let currentCorrectAnswer = {};

    startBtn.addEventListener('click', startGame);
    restartBtn.addEventListener('click', () => {
        scoreScreen.classList.add('hidden');
        startMenu.classList.remove('hidden');
    });

    submitBtn.addEventListener('click', handleSubmit);
    nextBtn.addEventListener('click', handleNext);

    function debounce(fn, delay) {
        let timer;
        return function(...args) {
            clearTimeout(timer);
            timer = setTimeout(() => fn.apply(this, args), delay);
        };
    }

    function startGame() {
        totalQuestions = parseInt(numQuestionsSelect.value, 10);
        currentQuestion = 1;
        score = 0;

        startMenu.classList.add('hidden');
        gameUI.classList.remove('hidden');

        generateQuestion();
    }

    function generateQuestion() {
        feedbackDiv.classList.add('hidden');
        submitBtn.disabled = false;
        resistanceInput.value = '';
        unitSelect.value = '1';
        upperLimitInput.value = '';
        upperUnitSelect.value = '1';
        lowerLimitInput.value = '';
        lowerUnitSelect.value = '1';
        nextBtn.classList.add('hidden');
        submitBtn.classList.remove('hidden');

        questionTitle.textContent = `Question ${currentQuestion} of ${totalQuestions}`;

        const band1Name = COLOR_NAMES[Math.floor(Math.random() * COLOR_NAMES.length)];
        const band2Name = COLOR_NAMES[Math.floor(Math.random() * COLOR_NAMES.length)];
        const multiplierName = MULTIPLIER_NAMES[Math.floor(Math.random() * MULTIPLIER_NAMES.length)];
        const toleranceName = TOLERANCE_NAMES[Math.floor(Math.random() * TOLERANCE_NAMES.length)];

        const band1 = COLORS[band1Name];
        const band2 = COLORS[band2Name];
        const multiplier = MULTIPLIERS[multiplierName];
        const tolerance = TOLERANCES[toleranceName];

        const resistanceValue = parseInt(`${band1.value}${band2.value}`, 10) * multiplier.value;

        currentCorrectAnswer = {
            resistance: resistanceValue,
            tolerance: tolerance.value,
            upper: resistanceValue + resistanceValue * tolerance.value,
            lower: resistanceValue - resistanceValue * tolerance.value
        };

        resistorBody.innerHTML = '';
        const bands = [
            { name: band1Name, hex: band1.hex },
            { name: band2Name, hex: band2.hex },
            { name: multiplierName, hex: multiplier.hex },
            { name: toleranceName, hex: tolerance.hex },
        ];
        
        bands.forEach(bandInfo => {
            const bandEl = document.createElement('div');
            bandEl.className = 'band';
            bandEl.style.backgroundColor = bandInfo.hex;
            if (bandInfo.name === 'brown') {
                bandEl.style.boxShadow = '0 0 8px 2px #3e2a0d88';
            }
            if (bandInfo.name === 'red') {
                bandEl.style.boxShadow = '0 0 8px 2px #c6282888';
            }
            const tooltipEl = document.createElement('div');
            tooltipEl.className = 'tooltip';
            tooltipEl.textContent = bandInfo.name.charAt(0).toUpperCase() + bandInfo.name.slice(1);
            
            bandEl.appendChild(tooltipEl);
            resistorBody.appendChild(bandEl);
        });
    }

    function handleSubmit() {
        const userResistance = parseFloat(resistanceInput.value) * parseFloat(unitSelect.value);
        const userUpper = parseFloat(upperLimitInput.value) * parseFloat(upperUnitSelect.value);
        const userLower = parseFloat(lowerLimitInput.value) * parseFloat(lowerUnitSelect.value);

        const resistanceCorrect = Math.abs(userResistance - currentCorrectAnswer.resistance) < 0.01;
        const upperCorrect = Math.abs(userUpper - currentCorrectAnswer.upper) < 0.5;
        const lowerCorrect = Math.abs(userLower - currentCorrectAnswer.lower) < 0.5;

        feedbackDiv.classList.remove('hidden');
        submitBtn.disabled = true;

        function escapeHTML(str) {
            return String(str)
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&#039;");
        }

        function formatWithUnit(value, unitValue) {
            let displayValue, suffix;
            if (unitValue == 1000000) {
                displayValue = (value / 1000000).toLocaleString(undefined, {maximumFractionDigits:3});
                suffix = 'MΩ';
            } else if (unitValue == 1000) {
                displayValue = (value / 1000).toLocaleString(undefined, {maximumFractionDigits:3});
                suffix = 'kΩ';
            } else {
                displayValue = value.toLocaleString(undefined, {maximumFractionDigits:3});
                suffix = 'Ω';
            }
            return `${displayValue} ${suffix}`;
        }

        if (resistanceCorrect && upperCorrect && lowerCorrect) {
            score++;
            feedbackDiv.textContent = 'Correct!';
            feedbackDiv.className = 'feedback correct';
        } else {
            let feedback = '';
            let anyCorrect = false;

            const userResUnit = parseFloat(unitSelect.value);
            if (resistanceCorrect) {
                feedback += `<span style="color: #15803d;">✔</span> Resistance: <b>${escapeHTML(formatWithUnit(currentCorrectAnswer.resistance, userResUnit))}</b> (Your answer: ${escapeHTML(formatWithUnit(userResistance, userResUnit))})<br>`;
                anyCorrect = true;
            } else {
                feedback += `<span style="color: #b91c1c;">✘</span> Resistance: <b>${escapeHTML(formatWithUnit(currentCorrectAnswer.resistance, userResUnit))}</b> (Your answer: ${escapeHTML(formatWithUnit(userResistance, userResUnit))})<br>`;
            }
            const userUpperUnit = parseFloat(upperUnitSelect.value);
            if (upperCorrect) {
                feedback += `<span style="color: #15803d;">✔</span> Upper limit: <b>${escapeHTML(formatWithUnit(currentCorrectAnswer.upper, userUpperUnit))}</b> (Your answer: ${escapeHTML(formatWithUnit(userUpper, userUpperUnit))})<br>`;
                anyCorrect = true;
            } else {
                feedback += `<span style="color: #b91c1c;">✘</span> Upper limit: <b>${escapeHTML(formatWithUnit(currentCorrectAnswer.upper, userUpperUnit))}</b> (Your answer: ${escapeHTML(formatWithUnit(userUpper, userUpperUnit))})<br>`;
            }
            const userLowerUnit = parseFloat(lowerUnitSelect.value);
            if (lowerCorrect) {
                feedback += `<span style="color: #15803d;">✔</span> Lower limit: <b>${escapeHTML(formatWithUnit(currentCorrectAnswer.lower, userLowerUnit))}</b> (Your answer: ${escapeHTML(formatWithUnit(userLower, userLowerUnit))})<br>`;
                anyCorrect = true;
            } else {
                feedback += `<span style="color: #b91c1c;">✘</span> Lower limit: <b>${escapeHTML(formatWithUnit(currentCorrectAnswer.lower, userLowerUnit))}</b> (Your answer: ${escapeHTML(formatWithUnit(userLower, userLowerUnit))})<br>`;
            }

            if (!anyCorrect) {
                feedback = "Incorrect.<br>" + feedback;
            } else {
                feedback = "Partially correct.<br>" + feedback;
            }

            feedbackDiv.innerHTML = feedback;
            feedbackDiv.className = 'feedback incorrect';
        }

        nextBtn.classList.remove('hidden');
        submitBtn.classList.add('hidden');
    }

    function handleNext() {
        currentQuestion++;
        if (currentQuestion > totalQuestions) {
            showScore();
        } else {
            generateQuestion();
        }
    }
    
    function showScore() {
        gameUI.classList.add('hidden');
        scoreScreen.classList.remove('hidden');
        scoreText.textContent = `Your score: ${score} / ${totalQuestions}`;
    }

    function formatResistance(value) {
        if (value >= 1000000) {
            return `${value / 1000000} M`;
        }
        if (value >= 1000) {
            return `${value / 1000} k`;
        }
        return value.toString();
    }
});