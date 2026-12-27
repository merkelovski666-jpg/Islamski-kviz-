const questions = [
  {
    question: "Koliko sura ima u Kur'anu?",
    options: ["112", "114", "116", "120"],
    answer: 1
  },
  {
    question: "Koja je prva objavljena sura u Kur'anu?",
    options: ["El-Fatiha", "El-Bekare", "El-Alek", "El-Ihlas"],
    answer: 2
  },
  {
    question: "Koliko ima islamskih šartova (stubova islama)?",
    options: ["4", "5", "6", "7"],
    answer: 1
  },
  {
    question: "U kojem mjesecu je počela objava Kur'ana?",
    options: ["Muharrem", "Ša'ban", "Ramazan", "Zul-hidždže"],
    answer: 2
  },
  {
    question: "Koji je najduži ajet u Kur'anu?",
    options: ["Ajetul-Kursijj", "Ajet o dugu (El-Bekare, 282)", "Prvi ajet sure Jasin", "Posljednji ajet sure El-Hašr"],
    answer: 1
  },
  {
    question: "Koji je melek bio zadužen za dostavljanje objave poslanicima?",
    options: ["Mikail", "Israfil", "Azrail", "Džibril"],
    answer: 3
  },
  {
    question: "U kojem gradu je rođen poslanik Muhammed, a.s.?",
    options: ["Medina", "Mekka", "Kuds (Jeruzalem)", "Taif"],
    answer: 1
  },
  {
    question: "Koja sura se naziva 'Srcem Kur'ana'?",
    options: ["El-Mulk", "El-Kehf", "Jasin", "Er-Rahman"],
    answer: 2
  },
  {
    question: "Koliko ima imanskih šartova?",
    options: ["5", "6", "7", "8"],
    answer: 1
  },
  {
    question: "U kojoj godini po hidžri je obavljena Bitka na Bedru?",
    options: ["1. godina", "2. godina", "3. godina", "5. godina"],
    answer: 1
  }
];

let currentQuestionIndex = 0;
let score = 0;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const questionCounter = document.getElementById("question-counter");
const scoreDisplay = document.getElementById("score-display");
const progressFill = document.getElementById("progress-fill");
const finalScoreText = document.getElementById("final-score-text");
const resultMessage = document.getElementById("result-message");

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});
restartBtn.addEventListener("click", startQuiz);

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  nextBtn.classList.add("hidden");
  const current = questions[currentQuestionIndex];

  questionText.textContent = current.question;
  questionCounter.textContent = `Pitanje ${currentQuestionIndex + 1} / ${questions.length}`;
  scoreDisplay.textContent = `Bodovi: ${score}`;
  progressFill.style.width = `${(currentQuestionIndex / questions.length) * 100}%`;

  optionsContainer.innerHTML = "";

  current.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.classList.add("option-btn");
    btn.textContent = option;
    btn.addEventListener("click", () => selectOption(btn, index, current.answer));
    optionsContainer.appendChild(btn);
  });
}

function selectOption(selectedBtn, selectedIndex, correctIndex) {
  const allButtons = optionsContainer.querySelectorAll(".option-btn");
  allButtons.forEach((btn) => (btn.disabled = true));

  if (selectedIndex === correctIndex) {
    selectedBtn.classList.add("correct");
    score++;
    scoreDisplay.textContent = `Bodovi: ${score}`;
  } else {
    selectedBtn.classList.add("wrong");
    allButtons[correctIndex].classList.add("correct");
  }

  progressFill.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;
  nextBtn.classList.remove("hidden");
}

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  finalScoreText.textContent = `${score} / ${questions.length}`;

  if (score === questions.length) {
    resultMessage.textContent = "Mašallah! Savršen rezultat!";
  } else if (score >= 7) {
    resultMessage.textContent = "Odlično znanje! Samo tako nastavi.";
  } else if (score >= 4) {
    resultMessage.textContent = "Solidan rezultat, ali možeš još bolje!";
  } else {
    resultMessage.textContent = "Pokušaj ponovo i nauči nešto novo.";
  }
}
