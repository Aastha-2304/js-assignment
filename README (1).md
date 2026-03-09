# JavaScript Coding & Timer Challenge

## Overview
This project contains solutions to 4 JavaScript tasks as part of a frontend assignment. All tasks are implemented in a single `index.html` file using plain HTML, CSS, and Vanilla JavaScript — no frameworks or dependencies required.

---

## Tasks

### Task 1 – Second Largest Number
- Given the array `[23, 45, 67, 89, 12, 90, 44]`
- Finds the second largest number **without sorting** the array
- Uses a single-pass loop with two tracking variables (`first`, `second`)

### Task 2 – Unique Elements
- Takes two arrays and returns only the elements that are **unique to either array** (not shared by both)
- Example: `[1,2,3,4,5]` and `[3,4,5,6,7]` → unique: `[1, 2, 6, 7]`

### Task 3 – Student Score Analysis
- Works with an array of student objects, each having a `name`, `age`, and `scores` array
- Calculates the **average score** for each student
- Identifies and logs the **top student** with the highest average
- Output: `"Top Student: [Name] with an average score of [score]"`

### Task 4 – One-Hour Countdown Timer
- Full 60-minute countdown timer built with HTML, CSS, and JavaScript
- Features:
  - ▶ Start, ⏸ Pause, ↺ Reset buttons
  - Time displayed in `MM:SS` format
  - Animated SVG ring that depletes as time passes
  - Negative countdown prevented
  - Completion message shown when timer reaches zero

---

## How to Run

No installation needed.

1. Download or clone this repository
2. Open `index.html` in any modern browser
3. All 4 tasks are interactive — click **▶ Run** on each task card

---

## Project Structure

```
js-assignment/
├── index.html      # All HTML, CSS, and JavaScript
├── .gitignore      # Ignores node_modules, .DS_Store, etc.
└── README.md       # Project documentation
```

---

## Tech Stack

| Technology | Usage |
|------------|-------|
| HTML5      | Page structure |
| CSS3       | Styling, animations, responsive layout |
| JavaScript | All task logic, timer, DOM manipulation |

---

## Key Concepts Used

- Array iteration without sorting (Task 1)
- Array filtering and spread operator (Task 2)
- `map()` and `reduce()` for data transformation (Task 3)
- `setInterval` / `clearInterval` for timer control (Task 4)
- SVG animation for visual timer ring (Task 4)
- DOM manipulation and event handling throughout
