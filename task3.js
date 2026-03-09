/**
 * TASK 3 – Student Score Analysis
 *
 * Approach:
 * - Use map() to calculate each student's average score.
 * - Use reduce() to find the student with the highest average.
 * - Log the result in the required format.
 */

const students = [
  { name: 'Alice',   age: 22, scores: [78, 85, 92] },
  { name: 'Bob',     age: 20, scores: [88, 90, 76] },
  { name: 'Charlie', age: 21, scores: [95, 80, 85] }
];

/**
 * Analyzes student scores to find averages and the top student.
 * @param {Object[]} students - Array of student objects
 * @returns {{ withAvg: Object[], top: Object }} Enriched array + top student
 */
function analyzeStudents(students) {
  // Step 1: Calculate average score for each student
  const withAvg = students.map(student => ({
    ...student,
    avg: +(student.scores.reduce((sum, score) => sum + score, 0) / student.scores.length).toFixed(2)
  }));

  // Step 2: Find the student with the highest average
  const top = withAvg.reduce((best, current) => current.avg > best.avg ? current : best);

  // Step 3: Log required output
  console.log(`Top Student: ${top.name} with an average score of ${top.avg}`);

  return { withAvg, top };
}

// ── Build student cards in the UI ──
const t3CardsEl = document.getElementById('t3-cards');

students.forEach(student => {
  const avg = +(student.scores.reduce((a, b) => a + b, 0) / student.scores.length).toFixed(2);

  const card = document.createElement('div');
  card.className = 'student-card';
  card.dataset.name = student.name;

  card.innerHTML = `
    <span class="student-name">${student.name}</span>
    <div class="score-bar-wrap">
      <div class="score-bar" data-avg="${avg}"></div>
    </div>
    <span class="score-val">${avg}</span>
    <span class="top-badge" style="display:none">★ TOP</span>
  `;

  t3CardsEl.appendChild(card);
});

/**
 * Runs Task 3, animates score bars, and highlights the top student.
 */
function runTask3() {
  const { withAvg, top } = analyzeStudents(students);

  // Animate score bars proportionally
  document.querySelectorAll('.score-bar').forEach(bar => {
    const avg = +bar.dataset.avg;
    bar.style.width = (avg / 100 * 100) + '%';
  });

  // Highlight the top student card
  document.querySelectorAll('.student-card').forEach(card => {
    const isTop = card.dataset.name === top.name;
    card.classList.toggle('top-student', isTop);
    card.querySelector('.top-badge').style.display = isTop ? 'inline' : 'none';
  });

  // Show output
  const out = document.getElementById('t3-out');
  out.textContent = `Top Student: ${top.name} with an average score of ${top.avg}`;
  out.classList.remove('empty');
}
