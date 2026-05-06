let quiz = null;
let questions = [];
let currentIndex = 0;
let score = 0;
let selectedAnswers = [];
let hasAnswered = false;

window.onload = function () {
  const quizId = Number(localStorage.getItem("currentNoiQuizId"));
  const savedQuizzes = JSON.parse(localStorage.getItem("noiSavedQuizzes")) || [];

  quiz = savedQuizzes.find(item => item.id === quizId);

  if (!quiz) {
    alert("Không tìm thấy bài quiz.");
    window.location.href = "noi.html";
    return;
  }

  questions = shuffleArray([...quiz.questions]);

  document.getElementById("quizTitle").innerText = quiz.title;
  document.getElementById("totalNumber").innerText = questions.length;

  showQuestion();
};

function showQuestion() {
  const q = questions[currentIndex];

  hasAnswered = false;

  document.getElementById("currentNumber").innerText = currentIndex + 1;
  document.getElementById("questionText").innerText = q.question;

  document.getElementById("answerA").innerText = q.options.A;
  document.getElementById("answerB").innerText = q.options.B;
  document.getElementById("answerC").innerText = q.options.C;
  document.getElementById("answerD").innerText = q.options.D;

  document.getElementById("feedbackBox").innerHTML = "";
  document.getElementById("nextBtn").disabled = true;

  const buttons = document.querySelectorAll(".play-answer");

  buttons.forEach(btn => {
    btn.classList.remove("correct-answer", "wrong-answer", "selected-answer");
    btn.disabled = false;
  });
}

function chooseAnswer(choice) {
  if (hasAnswered) return;

  hasAnswered = true;

  const q = questions[currentIndex];
  const correct = q.correctAnswer;

  selectedAnswers.push({
    question: q.question,
    options: q.options,
    selected: choice,
    correct: correct
  });

  const selectedBtn = getButtonByChoice(choice);
  const correctBtn = getButtonByChoice(correct);

  selectedBtn.classList.add("selected-answer");

  if (choice === correct) {
    score++;
    selectedBtn.classList.add("correct-answer");

    document.getElementById("feedbackBox").innerHTML =
      `<div class="feedback correct-feedback">
        ✅ Chính xác! Đáp án đúng là ${correct}.
      </div>`;
  } else {
    selectedBtn.classList.add("wrong-answer");

    if (correctBtn) {
      correctBtn.classList.add("correct-answer");
    }

    document.getElementById("feedbackBox").innerHTML =
      `<div class="feedback wrong-feedback">
        ❌ Sai. Đáp án đúng là ${correct}.
      </div>`;
  }

  document.getElementById("scoreText").innerText = score;
  document.getElementById("nextBtn").disabled = false;

  const buttons = document.querySelectorAll(".play-answer");
  buttons.forEach(btn => btn.disabled = true);
}

function nextQuestion() {
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    showQuestion();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  const stage = document.getElementById("quizStage");

  let reviewHTML = "";

  selectedAnswers.forEach((item, index) => {
    reviewHTML += `
      <div class="review-question">
        <h3>Câu ${index + 1}. ${item.question}</h3>
        <p>A. ${item.options.A}</p>
        <p>B. ${item.options.B}</p>
        <p>C. ${item.options.C}</p>
        <p>D. ${item.options.D}</p>
        <strong>Đáp án đúng: ${item.correct}</strong>
        <br>
        <span>Bạn chọn: ${item.selected}</span>
      </div>
    `;
  });

  stage.innerHTML = `
    <div class="finish-card">
      <h1>Hoàn thành quiz</h1>
      <p>Kết quả của bạn</p>
      <h2>${score} / ${questions.length}</h2>

      <button class="primary-btn" onclick="restartQuiz()">Làm lại random</button>
      <button class="secondary-btn" onclick="goBack()">Quay lại thư mục</button>
    </div>

    <div class="review-panel">
      <h2>Toàn bộ đề, đáp án và lựa chọn của bạn</h2>
      ${reviewHTML}
    </div>
  `;
}

function restartQuiz() {
  currentIndex = 0;
  score = 0;
  selectedAnswers = [];
  questions = shuffleArray([...quiz.questions]);
  showQuestion();
}

function getButtonByChoice(choice) {
  return document.querySelector(`.play-answer[onclick="chooseAnswer('${choice}')"]`);
}

function shuffleArray(array) {
  return array.sort(() => Math.random() - 0.5);
}

function goBack() {
  window.location.href = "noi.html";
}