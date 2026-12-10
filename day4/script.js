// Day 4 - Interactive Profile: show a message when the button is clicked
const btn = document.getElementById("btn");
const message = document.getElementById("message");

btn.addEventListener("click", function () {
  message.textContent = "Hello! Thanks for visiting my profile.";
  message.classList.add("show");
});
