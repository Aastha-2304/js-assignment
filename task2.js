/**
 * TASK 2 – Return Unique Elements from Two Arrays
 *
 * Approach:
 * - Merge both arrays into one using the spread operator.
 * - Filter items that do NOT exist in both arrays.
 * - An item is "unique" if it appears in only one of the arrays.
 */

const arrA = [1, 2, 3, 4, 5];
const arrB = [3, 4, 5, 6, 7];

/**
 * Returns elements that are unique to either array (not shared by both).
 * @param {any[]} a - First array
 * @param {any[]} b - Second array
 * @returns {any[]} Array of unique elements
 */
function uniqueElements(a, b) {
  const allItems = [...a, ...b];
  return allItems.filter(item => !a.includes(item) || !b.includes(item));
}

// ── Render chips for both arrays ──

/**
 * Renders number chips into a container element.
 * @param {string} elId - DOM element ID
 * @param {number[]} arr - Numbers to render
 * @param {string} color - CSS color for the chips
 */
function renderChipSet(elId, arr, color) {
  const el = document.getElementById(elId);
  arr.forEach(n => {
    const chip = document.createElement('span');
    chip.className = 'num-chip';
    chip.style.color = color;
    chip.textContent = n;
    el.appendChild(chip);
  });
}

renderChipSet('t2-a', arrA, '#00f5a0');
renderChipSet('t2-b', arrB, '#00b4d8');

/**
 * Runs Task 2 and displays the unique elements result.
 */
function runTask2() {
  const result = uniqueElements(arrA, arrB);

  // Log to browser console
  console.log('Task 2 — Unique Elements:', result);

  // Show output
  const out = document.getElementById('t2-out');
  out.textContent = `Unique Elements: [${result.join(', ')}]`;
  out.classList.remove('empty');
}
