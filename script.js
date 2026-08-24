const questions = [
  { q: "What does ACM-W stand for?", options: ["Association for Computing Machinery - Women", "Advanced Computer Machinery World", "Association of Coding Masters Women", "Automated Computing Model Women"], answer: 0 },
  { q: "What is the primary mission of ACM-W?", options: ["Build hardware systems", "Support, celebrate, and advocate for women in computing", "Host gaming tournaments", "Develop commercial search engines"], answer: 1 },
  { q: "Which Turing Award winner and AI pioneer is often referred to as a 'Godfather of AI'?", options: ["Geoffrey Hinton", "Ada Lovelace", "Alan Turing", "Guido van Rossum"], answer: 0 },
  { q: "What does 'NLP' stand for in Artificial Intelligence?", options: ["New Logic Programming", "Natural Language Processing", "Neural Level Performance", "Network Layer Protocol"], answer: 1 },
  { q: "Which subfield of AI focuses on enabling machines to learn from data without explicit programming?", options: ["Machine Learning", "Database Management", "Web Assembly", "Cybersecurity"], answer: 0 },
  { q: "What test was proposed to evaluate if a machine can exhibit intelligent behavior indistinguishable from a human?", options: ["Voight-Kampff Test", "Turing Test", "Binary Test", "Markov Test"], answer: 1 },
  { q: "What type of Neural Network is specifically optimized for processing visual data/images?", options: ["CNN (Convolutional Neural Network)", "RNN (Recurrent Neural Network)", "ANFIS", "Linear Regression"], answer: 0 },
  { q: "Which AI milestone saw IBM's Deep Blue defeat world chess champion Garry Kasparov?", options: ["1985", "1997", "2010", "2020"], answer: 1 },
  { q: "What is the term for AI model training where the algorithm is provided with labeled data?", options: ["Unsupervised Learning", "Supervised Learning", "Reinforcement Learning", "Zero-shot Learning"], answer: 1 },
  { q: "Which modern architecture powers Large Language Models (LLMs) like ChatGPT and Claude?", options: ["Transformer Architecture", "Decision Trees", "K-Means Clustering", "Genetic Algorithms"], answer: 0 }
];

let currentQuestion = 0;
let score = 0;
let user = "";

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const usernameInput = document.getElementById("username");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const questionCount = document.getElementById("question-count");
const nextBtn = document.getElementById("next-btn");

document.getElementById("start-btn").addEventListener("click", () => {
  user = usernameInput.value.trim();
  if (!user) return alert("Please enter your name!");
  startScreen.classList.add("hide");
  quizScreen.classList.remove("hide");
  loadQuestion();
});

function loadQuestion() {
  nextBtn.classList.add("hide");
  optionsContainer.innerHTML = "";
  const q = questions[currentQuestion];
  questionCount.innerText = `Question ${currentQuestion + 1}/${questions.length}`;
  questionText.innerText = q.q;

  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.classList.add("option-btn");
    btn.innerText = opt;
    btn.onclick = () => selectOption(idx, btn);
    optionsContainer.appendChild(btn);
  });
}

function selectOption(idx, selectedBtn) {
  const correctIdx = questions[currentQuestion].answer;
  const buttons = optionsContainer.children;
  
  for (let b of buttons) b.disabled = true;

  if (idx === correctIdx) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
    buttons[correctIdx].classList.add("correct");
  }
  nextBtn.classList.remove("hide");
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
});

function showResults() {
  quizScreen.classList.add("hide");
  resultScreen.classList.remove("hide");
  document.getElementById("final-score").innerText = `Your Score: ${score}/${questions.length}`;

  let leaderboard = JSON.parse(localStorage.getItem("quiz_leaderboard")) || [];
  leaderboard.push({ name: user, score: score });
  leaderboard.sort((a, b) => b.score - a.score);
  localStorage.setItem("quiz_leaderboard", JSON.stringify(leaderboard));

  const list = document.getElementById("leaderboard-list");
  list.innerHTML = leaderboard.slice(0, 5).map(item => 
    `<li><span>${item.name}</span><strong>${item.score}/10</strong></li>`
  ).join("");
}

document.getElementById("restart-btn").addEventListener("click", () => location.reload());