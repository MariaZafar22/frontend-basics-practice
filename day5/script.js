// Day 5 - Student Registration Form: simple JavaScript validation
const form = document.getElementById("registerForm");
const message = document.getElementById("message");

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const age = document.getElementById("age").value.trim();
  const course = document.getElementById("course").value;
  const password = document.getElementById("password").value;

  if (name === "" || email === "" || age === "" || course === "" || password === "") {
    showMessage("Please fill in all the fields.", "error");
  } else if (!email.includes("@") || !email.includes(".")) {
    showMessage("Please enter a valid email address.", "error");
  } else if (Number(age) < 1 || Number(age) > 100) {
    showMessage("Please enter a valid age.", "error");
  } else if (password.length < 6) {
    showMessage("Password must be at least 6 characters long.", "error");
  } else {
    showMessage("Registration successful! Welcome, " + name + ".", "success");
    form.reset();
  }
});
