/**
 * TASK 1 – Find Second Largest Number
 *
 * Approach:
 * - Use a single loop (no sorting) with two variables:
 *   `first` (largest) and `second` (second largest).
 * - On each iteration, update them based on comparisons.
 * - Time Complexity: O(n) — one pass through the array.
 */

const t1Array = [23, 45, 67, 89, 12, 90, 44];

/**
 * Finds the second largest number in an array without sorting.
 * @param {number[]} arr - Array of numbers
 * @returns {number} The second largest value
 */
function findSecondLargest(arr) {
  let first = -Infinity;
  let second = -Infinity;

  for (let n of arr) {
    if (n > first) {
      second = first; // old largest becomes second
      first = n;      // new largest found
    } else if (n > second && n !== first) {
      second = n;     // new second largest found
    }
  }

  return second;
}

// ── Render number chips in the UI ──
const t1ChipsEl = document.getElementById('t1-chips');

t1Array.forEach(n => {
  const chip = document.createElement('span');
  chip.className = 'num-chip';
  chip.textContent = n;
  chip.dataset.val = n;
  t1ChipsEl.appendChild(chip);
});

/**
 * Runs Task 1, highlights the result chip, and shows output.
 */
function runTask1() {
  const result = findSecondLargest(t1Array);

  // Log to browser console
  console.log('Task 1 — Second Largest:', result);

  // Highlight the matching chip
  document.querySelectorAll('#t1-chips .num-chip').forEach(chip => {
    chip.classList.toggle('highlight', +chip.dataset.val === result);
  });

  // Show output
  const out = document.getElementById('t1-out');
  out.textContent = `Second Largest Number: ${result}`;
  out.classList.remove('empty');
}
