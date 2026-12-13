const form = document.getElementById("quiz-form");
const questions = document.querySelectorAll(".question");
const message = document.getElementById("message");
const result = document.getElementById("result");
const scoreEl = document.getElementById("score");
const feedbackEl = document.getElementById("feedback");
const submitBtn = document.getElementById("submit-btn");
const restartBtn = document.getElementById("restart-btn");

function submitQuiz(event) {
  event.preventDefault();
  message.textContent = "";

  // Check that every question has an answer
  let unanswered = 0;
  questions.forEach(function (q) {
    const picked = q.querySelector("input:checked");
    q.classList.toggle("unanswered", !picked);
    if (!picked) unanswered++;
  });

  if (unanswered > 0) {
    message.textContent = "Please answer all questions before submitting (" + unanswered + " left).";
    return;
  }

  // Calculate score and show correct / wrong answers
  let score = 0;
  questions.forEach(function (q) {
    const correct = q.dataset.answer;
    const picked = q.querySelector("input:checked");
    if (picked.value === correct) score++;

    q.querySelectorAll("label").forEach(function (label) {
      const value = label.querySelector("input").value;
      if (value === correct) label.classList.add("correct");
      else if (value === picked.value) label.classList.add("wrong");
    });
    q.querySelectorAll("input").forEach(function (i) { i.disabled = true; });
  });

  showResult(score, questions.length);
}

function showResult(score, total) {
  scoreEl.textContent = "Score: " + score + "/" + total;
  result.classList.remove("high", "low");

  if (score >= 4) {
    feedbackEl.textContent = "Excellent work! You really know your basics.";
    result.classList.add("high");
  } else if (score >= 3) {
    feedbackEl.textContent = "Good effort! A little more practice and you'll get there.";
  } else {
    feedbackEl.textContent = "Keep learning and try again. You can do it!";
    result.classList.add("low");
  }

  result.hidden = false;
  submitBtn.disabled = true;
  restartBtn.hidden = false;
  result.scrollIntoView({ behavior: "smooth", block: "center" });
}

function restartQuiz() {
  form.reset();
  questions.forEach(function (q) {
    q.classList.remove("unanswered");
    q.querySelectorAll("label").forEach(function (l) { l.classList.remove("correct", "wrong"); });
    q.querySelectorAll("input").forEach(function (i) { i.disabled = false; });
  });
  message.textContent = "";
  result.hidden = true;
  submitBtn.disabled = false;
  restartBtn.hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

form.addEventListener("submit", submitQuiz);
restartBtn.addEventListener("click", restartQuiz);
