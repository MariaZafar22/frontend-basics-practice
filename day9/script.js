const colorName = document.getElementById("color-name");
const colorButtons = document.querySelectorAll("[data-color]");
const randomBtn = document.getElementById("random-btn");
const resetBtn = document.getElementById("reset-btn");

// Remember the original background so Reset can restore it
const originalColor = getComputedStyle(document.body).backgroundColor;

function changeColor(color, label) {
  document.body.style.backgroundColor = color;
  colorName.textContent = label;
}

function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return "rgb(" + r + ", " + g + ", " + b + ")";
}

function resetColor() {
  document.body.style.backgroundColor = originalColor;
  colorName.textContent = "Default";
}

colorButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const color = button.dataset.color;
    changeColor(color, color.charAt(0).toUpperCase() + color.slice(1));
  });
});

randomBtn.addEventListener("click", function () {
  const color = getRandomColor();
  changeColor(color, "Random " + color);
});

resetBtn.addEventListener("click", resetColor);
