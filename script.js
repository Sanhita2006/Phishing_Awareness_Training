
const questions = [
  {
    question: "What is phishing?",
    answers: [
      "A type of computer hardware",
      "A cyberattack that tricks people into revealing sensitive information",
      "A method of improving internet speed",
      "A software update"
    ],
    correct: 1,
    explanation: "Phishing is a cyberattack where attackers impersonate trusted sources to steal sensitive information."
  },
  {
    question: "Which is a common sign of a phishing email?",
    answers: [
      "A familiar sender address",
      "An unexpected urgent request for personal information",
      "A regular newsletter you subscribed to",
      "A normal email signature"
    ],
    correct: 1,
    explanation: "Unexpected urgency and requests for sensitive information are common phishing warning signs."
  },
  {
    question: "What should you do before clicking an email link?",
    answers: [
      "Click immediately",
      "Forward it to everyone",
      "Check the sender and inspect the destination URL",
      "Disable your antivirus"
    ],
    correct: 2,
    explanation: "Always verify the sender and carefully inspect links before opening them."
  },
  {
    question: "What is social engineering?",
    answers: [
      "Manipulating people into revealing information or taking unsafe actions",
      "Building social media websites",
      "Repairing computer networks",
      "Creating strong passwords"
    ],
    correct: 0,
    explanation: "Social engineering uses psychological manipulation to exploit human trust."
  },
  {
    question: "What is a fake website often designed to do?",
    answers: [
      "Improve computer performance",
      "Steal login credentials or financial information",
      "Update your browser",
      "Protect your identity"
    ],
    correct: 1,
    explanation: "Fake websites often imitate legitimate websites to steal personal information."
  },
  {
    question: "What is the safest way to visit your bank's website?",
    answers: [
      "Click a random email link",
      "Use a link sent by an unknown person",
      "Type the bank's official address yourself",
      "Use any website with a bank logo"
    ],
    correct: 2,
    explanation: "Typing the official website address yourself helps avoid fraudulent links."
  },
  {
    question: "What does an attacker use in a 'baiting' attack?",
    answers: [
      "A tempting offer or item to trick someone",
      "A normal software update",
      "A strong password",
      "A secure connection"
    ],
    correct: 0,
    explanation: "Baiting uses something attractive, such as a free download, to trick victims."
  },
  {
    question: "What should you do if you receive a suspicious attachment?",
    answers: [
      "Open it immediately",
      "Download it and share it",
      "Verify the sender and report the email",
      "Disable security software"
    ],
    correct: 2,
    explanation: "Do not open unexpected attachments. Verify the sender and report suspicious messages."
  },
  {
    question: "Which practice helps protect your online accounts?",
    answers: [
      "Using the same password everywhere",
      "Sharing passwords with friends",
      "Using strong unique passwords and multi-factor authentication",
      "Writing passwords in public places"
    ],
    correct: 2,
    explanation: "Strong unique passwords and multi-factor authentication add important layers of protection."
  },
  {
    question: "What should you do if you accidentally enter your password on a phishing website?",
    answers: [
      "Ignore it",
      "Change the password immediately using the official website and report the incident",
      "Share the password with someone",
      "Keep using the same password"
    ],
    correct: 1,
    explanation: "Change the compromised password immediately, secure related accounts, and report the incident."
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionNumber = document.getElementById("question-number");
const scoreLabel = document.getElementById("score-label");
const progressFill = document.getElementById("progress-fill");
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");
const resultElement = document.getElementById("quiz-result");
const quizElement = document.getElementById("quiz");

function showQuestion() {
  answered = false;

  const current = questions[currentQuestion];

  questionNumber.textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;

  scoreLabel.textContent = `Score: ${score}`;

  progressFill.style.width =
    `${(currentQuestion / questions.length) * 100}%`;

  questionElement.textContent = current.question;

  answersElement.replaceChildren();
  feedbackElement.textContent = "";
  feedbackElement.className = "";

  nextButton.disabled = true;
  nextButton.textContent =
    currentQuestion === questions.length - 1
      ? "See Results"
      : "Next Question";

  current.answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.textContent = answer;
    button.className = "answer-option";
    button.type = "button";

    button.addEventListener("click", () => {
      selectAnswer(index);
    });

    answersElement.appendChild(button);
  });
}

function selectAnswer(selectedIndex) {
  if (answered) return;

  answered = true;

  const current = questions[currentQuestion];
  const buttons = answersElement.querySelectorAll("button");

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === current.correct) {
      button.classList.add("correct");
    }

    if (index === selectedIndex && index !== current.correct) {
      button.classList.add("incorrect");
    }
  });

  if (selectedIndex === current.correct) {
    score++;

    feedbackElement.textContent =
      `Correct! ${current.explanation}`;

    feedbackElement.className = "feedback correct-feedback";
  } else {
    feedbackElement.textContent =
      `Incorrect. ${current.explanation}`;

    feedbackElement.className = "feedback incorrect-feedback";
  }

  scoreLabel.textContent = `Score: ${score}`;
  nextButton.disabled = false;
}

function showResults() {
  quizElement.style.display = "none";
  resultElement.style.display = "block";

  const percentage = Math.round(
    (score / questions.length) * 100
  );

  let message = "";

  if (percentage >= 80) {
    message = "Excellent! You have a strong understanding of phishing awareness.";
  } else if (percentage >= 50) {
    message = "Good effort! Review the lessons to improve your knowledge.";
  } else {
    message = "Keep learning! Review the training materials and try again.";
  }

  resultElement.replaceChildren();

  const heading = document.createElement("h3");
  heading.textContent = "Quiz Completed!";

  const scoreHeading = document.createElement("h2");
  scoreHeading.textContent = `${score} / ${questions.length}`;

  const scoreText = document.createElement("p");
  scoreText.textContent = `Your Score: ${percentage}%`;

  const messageText = document.createElement("p");
  messageText.textContent = message;

  const restartButton = document.createElement("button");
  restartButton.id = "restart-button";
  restartButton.type = "button";
  restartButton.textContent = "Restart Quiz";

  resultElement.append(
    heading,
    scoreHeading,
    scoreText,
    messageText,
    restartButton
  );

  progressFill.style.width = "100%";

  restartButton.addEventListener("click", restartQuiz);
}

function nextQuestion() {
  if (!answered) return;

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    showResults();
  }
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  answered = false;

  resultElement.style.display = "none";
  quizElement.style.display = "block";

  showQuestion();
}

nextButton.addEventListener("click", nextQuestion);

showQuestion();
