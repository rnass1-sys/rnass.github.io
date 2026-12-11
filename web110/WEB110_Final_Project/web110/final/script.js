document.addEventListener("DOMContentLoaded", () => {
  const greetButton = document.getElementById("greet-button");
  if (greetButton) greetButton.addEventListener("click", () => {
    const name = document.getElementById("visitor-name").value.trim();
    document.getElementById("greeting-output").textContent = name
      ? `Hello, ${name}! Thanks for exploring the WEB110 Showcase.`
      : "Please enter your name first.";
  });

  const dateButton = document.getElementById("date-button");
  if (dateButton) dateButton.addEventListener("click", () => {
    document.getElementById("date-output").textContent = new Date().toLocaleDateString(undefined, {
      weekday: "long", year: "numeric", month: "long", day: "numeric"
    });
  });

  document.querySelectorAll("[data-theme]").forEach(button => button.addEventListener("click", () => {
    const themes = {blue:["#162c4e","#68a7ff"],mint:["#173c3a","#78e3c3"],purple:["#30254d","#b69cff"]};
    const [background, accent] = themes[button.dataset.theme];
    const demo = document.getElementById("style-demo");
    if (demo) { demo.style.backgroundColor = background; demo.style.borderColor = accent; document.getElementById("demo-heading").style.color = accent; }
  }));

  const quiz = document.getElementById("quiz-form");
  if (quiz) quiz.addEventListener("submit", event => {
    event.preventDefault();
    const answers = {q1:"b",q2:"a",q3:"c"};
    let score = 0;
    Object.entries(answers).forEach(([question, answer]) => {
      const selected = quiz.querySelector(`input[name="${question}"]:checked`);
      if (selected && selected.value === answer) score++;
    });
    document.getElementById("quiz-result").textContent = `You scored ${score} out of 3. ${
      score === 3 ? "Excellent work!" : score === 2 ? "Good job—review the topic pages for the last detail." : "Keep practicing. Review the topic pages and try again!"
    }`;
  });
});