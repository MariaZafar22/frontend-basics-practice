// Day 6 - Responsive Profile Cards: View Profile button

// Extra information shown for each card (same order as the cards in HTML)
const details = [
  "Maria is a 7th semester BSCS student. She enjoys building AI and web projects and sharing them on GitHub.",
  "Ayesha is practicing frontend development. She likes UI design and turning ideas into clean web pages.",
  "Sara is learning Python and data science. She enjoys working with data and exploring machine learning."
];

const buttons = document.querySelectorAll(".view-btn");

buttons.forEach(function (button, index) {
  button.addEventListener("click", function () {
    const card = button.parentElement;
    const more = card.querySelector(".more");

    if (more.classList.contains("show")) {
      // Hide the extra information
      more.classList.remove("show");
      more.innerText = "";
      button.innerText = "View Profile";
    } else {
      // Show the extra information
      more.innerText = details[index];
      more.classList.add("show");
      button.innerText = "Hide Profile";
    }
  });
});
