let count = 0;

const countDisplay = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");
const increase5Btn = document.getElementById("increase5");
const noNegative = document.getElementById("no-negative");

function updateDisplay() {
  countDisplay.textContent = count;
  countDisplay.classList.remove("positive", "negative", "zero");

  if (count > 0) countDisplay.classList.add("positive");
  else if (count < 0) countDisplay.classList.add("negative");
  else countDisplay.classList.add("zero");

  // Nothing left to decrease when negatives are blocked and the count is 0
  decreaseBtn.disabled = noNegative.checked && count <= 0;
}

function increase() { count += 1; updateDisplay(); }

function decrease() {
  if (noNegative.checked && count <= 0) return;
  count -= 1;
  updateDisplay();
}

function increaseByFive() { count += 5; updateDisplay(); }

function reset() { count = 0; updateDisplay(); }

increaseBtn.addEventListener("click", increase);
decreaseBtn.addEventListener("click", decrease);
increase5Btn.addEventListener("click", increaseByFive);
resetBtn.addEventListener("click", reset);

noNegative.addEventListener("change", function () {
  if (noNegative.checked && count < 0) count = 0;
  updateDisplay();
});

updateDisplay();
