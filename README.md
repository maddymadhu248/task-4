# Milestone 4: A three-question quiz

EdBytes Full Stack Development (EDB-2612-FSD-0033) — Task 4 submission files.

## Files Included
- index.html: Starter HTML page with #question, #answers, #feedback, #next, and #score.
- style.css: Starter stylesheet.
- app.js: Completed three-question quiz logic with single-click answer locking, feedback, Next/Finish flow, and final score out of 3.

## Test Notes
- Correct run: Selected h1, CSS, and 7 -> Final score: 3 out of 3.
- Mixed-answer run: Clicked Next before answering (blocked), then chose h1 (Correct), SQL (Incorrect), and 7 (Correct) -> Final score: 2 out of 3.
- Decision: Guarded answer clicks with answered and disabled choice buttons to prevent double-scoring.
