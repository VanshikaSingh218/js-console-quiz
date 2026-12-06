

// 1. Array of quiz questions and answers
const quizQuestions = [
  { question: "What does HTML stand for?", answer: "hypertext markup language" },
  { question: "Which language is used to style web pages?", answer: "css" },
  { question: "Which keyword declares a constant in JavaScript?", answer: "const" },
  { question: "Which method converts a string to lowercase in JavaScript?", answer: "tolowercase" },
  { question: "Which built-in function shows a pop-up message box in the browser?", answer: "alert" },
  { question: "Which loop is commonly used to iterate over an array by index?", answer: "for" }
];

// Function that runs the quiz
function runQuiz() {
  // 3. Score initialization
  let score = 0;

  //  Loop through all questions
  for (let i = 0; i < quizQuestions.length; i++) {
    // 5. Ask the question
    let userInput = prompt(`Question ${i + 1} of ${quizQuestions.length}:\n${quizQuestions[i].question}`);

    // Handle Cancel button (prompt returns null)
    if (userInput === null) {
      alert("Quiz cancelled.");
      return;
    }

    // 6. Normalize the input
    userInput = userInput.toLowerCase().trim();

    // 7. Check the answer
    if (userInput === quizQuestions[i].answer) {
      score++;
      // 8. Feedback
      alert("Correct! 🎉");
    } else {
      alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  // 9. Final score
  alert(`Quiz finished!\nYour score: ${score} out of ${quizQuestions.length}`);
  console.log(`Final Score: ${score}/${quizQuestions.length}`);
}

// 10. Start the quiz
// If the page has a Start button (GitHub Pages), the button starts the quiz.
// If pasted in the console, it starts automatically.
if (typeof document === "undefined" || !document.getElementById("startBtn")) {
  runQuiz();
}