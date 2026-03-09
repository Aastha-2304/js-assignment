/**
 * TASK 4 – One-Hour Countdown Timer
 *
 * Features:
 * - Start, Pause, Reset controls
 * - MM:SS display format
 * - SVG ring animation showing time remaining
 * - Prevents negative countdown
 * - Shows completion message at zero
 *
 * Approach:
 * - setInterval() ticks every 1000ms (1 second)
 * - clearInterval() stops the timer on pause/reset
 * - SVG strokeDashoffset controls the ring fill visually
 */

// ── Constants ──
const TOTAL_SECONDS = 60 * 60;          // 3600 seconds = 1 hour
const CIRCUMFERENCE = 2 * Math.PI * 100; // SVG circle radius = 100 → ≈ 628.3

// ── State ──
let remaining = TOTAL_SECONDS;
let intervalId = null;
let running    = false;

// ── DOM References ──
const displayEl = document.getElementById('timer-display');
const labelEl   = document.getElementById('timer-label');
const msgEl     = document.getElementById('timer-msg');
const btnStart  = document.getElementById('btn-start');
const btnPause  = document.getElementById('btn-pause');
const ringFg    = document.getElementById('ring-fg');

// ── Init SVG ring ──
ringFg.style.strokeDasharray  = CIRCUMFERENCE;
ringFg.style.strokeDashoffset = 0;

/**
 * Formats seconds into MM:SS string.
 * @param {number} secs - Total seconds
 * @returns {string} Formatted time e.g. "45:30"
 */
function formatTime(secs) {
  const minutes = String(Math.floor(secs / 60)).padStart(2, '0');
  const seconds = String(secs % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

/**
 * Updates the SVG ring to reflect remaining time.
 * @param {number} secs - Remaining seconds
 */
function updateRing(secs) {
  const progress = secs / TOTAL_SECONDS;        // 1.0 → 0.0
  const offset   = CIRCUMFERENCE * (1 - progress); // 0 → full circumference
  ringFg.style.strokeDashoffset = offset;
}

/**
 * Called every second by setInterval.
 * Decrements timer and checks for completion.
 */
function tick() {
  // Guard: prevent negative countdown
  if (remaining <= 0) {
    clearInterval(intervalId);
    running = false;
    remaining = 0;

    displayEl.textContent = '00:00';
    labelEl.textContent   = 'complete';
    msgEl.textContent     = "🎉 Time's up! Well done!";
    btnStart.disabled     = true;
    btnPause.disabled     = true;
    updateRing(0);
    return;
  }

  remaining--;
  displayEl.textContent = formatTime(remaining);
  updateRing(remaining);
}

/**
 * Starts the countdown timer.
 */
function timerStart() {
  // Prevent starting if already running or finished
  if (running || remaining <= 0) return;

  running = true;
  msgEl.textContent   = '';
  labelEl.textContent = 'remaining';
  intervalId          = setInterval(tick, 1000);

  btnStart.disabled = true;
  btnPause.disabled = false;
}

/**
 * Pauses the countdown timer.
 */
function timerPause() {
  if (!running) return;

  clearInterval(intervalId);
  running = false;

  labelEl.textContent = 'paused';
  btnStart.disabled   = false;
  btnPause.disabled   = true;
}

/**
 * Resets the timer back to 1 hour.
 */
function timerReset() {
  clearInterval(intervalId);
  running   = false;
  remaining = TOTAL_SECONDS;

  displayEl.textContent = formatTime(TOTAL_SECONDS);
  labelEl.textContent   = 'remaining';
  msgEl.textContent     = '';

  btnStart.disabled = false;
  btnPause.disabled = true;

  updateRing(TOTAL_SECONDS);
}
