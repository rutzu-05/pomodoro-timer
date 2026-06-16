let timerId = null;
let timeRemaining = 25 * 60; // 25 minutes in seconds
let isRunning = false;

const timerDisplay = document.getElementById('timer');
const startButton = document.getElementById('btn-iniciar');
const pauseButton = document.getElementById('btn-pausar');

function updateDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    
    // Pad minutes and seconds with leading zeros if they are single digits
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');
    
    timerDisplay.textContent = `${formattedMinutes}:${formattedSeconds}`;
}

function startTimer() {
    if (isRunning) return; // Prevent multiple intervals running at the same time
    
    isRunning = true;
    
    timerId = setInterval(() => {
        if (timeRemaining > 0) {
            timeRemaining--;
            updateDisplay();
        } else {
            clearInterval(timerId);
            timerId = null;
            isRunning = false;
            alert('¡Tiempo cumplido! Tu sesión de Pomodoro ha terminado.');
        }
    }, 1000);
}

function pauseTimer() {
    if (!isRunning) return;
    
    clearInterval(timerId);
    timerId = null;
    isRunning = false;
}

startButton.addEventListener('click', startTimer);
pauseButton.addEventListener('click', pauseTimer);

// Initial display setup
updateDisplay();
