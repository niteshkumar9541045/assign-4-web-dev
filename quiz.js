const quizQuestions = [
  { question: "What is the capital of France?", answer: "Paris" },
  { question: "Which planet is known as the Red Planet?", answer: "Mars" },
  { question: "What is 5 + 7?", answer: "12" },
  { question: "How many sides does a hexagon have? Enter a number.", answer: "6" },
  { question: "Which language runs this quiz in the browser console?", answer: "JavaScript" }
];

function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    const { question, answer } = quizQuestions[i];
    const response = prompt(
      `Question ${i + 1} of ${quizQuestions.length}\n${question}`
    );

    // Cancel returns null, so check for it before calling string methods.
    if (response === null) {
      alert(`Skipped. The correct answer is ${answer}.`);
    } else if (response.trim().toLowerCase() === answer.trim().toLowerCase()) {
      score++;
      alert("Correct!");
    } else {
      alert(`Incorrect. The correct answer is ${answer}.`);
    }
  }

  alert(`Quiz complete! Your final score is ${score} out of ${quizQuestions.length}.`);
}

runQuiz();
