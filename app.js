const questions = [
  { text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0 },
  { text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0 },
  { text: 'How many days in a week?', choices: ['5', '7', '9'], answer: 1 }
];

let index = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('next');
const scoreEl = document.getElementById('score');

function render() {
  const current = questions[index];
  questionEl.textContent = current.text;
  feedbackEl.textContent = '';
  answered = false;
  answersEl.replaceChildren();

  current.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = choice;
    button.onclick = () => {
      if (answered) return;
      answered = true;

      if (choiceIndex === current.answer) {
        score += 1;
        feedbackEl.textContent = 'Correct';
      } else {
        feedbackEl.textContent = 'Incorrect';
      }

      Array.from(answersEl.children).forEach((btn) => {
        btn.disabled = true;
      });
    };
    answersEl.append(button);
  });

  nextBtn.disabled = false;
  nextBtn.textContent = index === questions.length - 1 ? 'Finish' : 'Next';
}

nextBtn.onclick = () => {
  if (!answered) {
    feedbackEl.textContent = 'Please select an answer before continuing.';
    return;
  }

  index += 1;
  if (index < questions.length) {
    render();
  } else {
    answersEl.replaceChildren();
    nextBtn.disabled = true;
    feedbackEl.textContent = 'Quiz complete.';
    scoreEl.textContent = `Final score: ${score} out of ${questions.length}`;
  }
};

render();
