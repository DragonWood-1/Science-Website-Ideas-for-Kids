// Wonder Lab quiz — simple multiple-choice questions for the homepage.
(function () {
  var quizEl = document.getElementById("quiz");
  if (!quizEl) return;

  var questions = [
    {
      q: "What do plants need to make their own food?",
      options: ["Sunlight, water, and air", "Pizza and juice", "Dirt only", "Moonlight"],
      answer: 0,
      explain: "Plants use sunlight, water, and a gas from the air (carbon dioxide) to make food. It's called photosynthesis!"
    },
    {
      q: "If you drop a ball, why does it fall down instead of up?",
      options: ["The wind pushes it", "Gravity pulls it toward Earth", "Balls just like the floor", "Magnets in the ground"],
      answer: 1,
      explain: "Gravity is an invisible pull. Earth pulls everything toward it — that's why we don't float away!"
    },
    {
      q: "What is everything around you made of?",
      options: ["Tiny pieces called atoms", "Cheese", "Light", "Sound"],
      answer: 0,
      explain: "Atoms are SO tiny that millions fit on the tip of a pencil. They join together to make everything!"
    },
    {
      q: "What does an engineer do?",
      options: ["Only drives trains", "Uses science to design and build things", "Just does math homework", "Watches experiments"],
      answer: 1,
      explain: "Engineers solve problems by designing, building, and testing — bridges, apps, robots, rockets, and more."
    }
  ];

  var current = 0;

  function render() {
    var item = questions[current];
    quizEl.innerHTML = "";

    var h3 = document.createElement("h3");
    h3.textContent = "Question " + (current + 1) + " of " + questions.length + ": " + item.q;
    quizEl.appendChild(h3);

    var optionsDiv = document.createElement("div");
    optionsDiv.className = "quiz-options";
    item.options.forEach(function (text, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = text;
      btn.addEventListener("click", function () { pick(i, btn, optionsDiv, item); });
      optionsDiv.appendChild(btn);
    });
    quizEl.appendChild(optionsDiv);

    var feedback = document.createElement("p");
    feedback.className = "quiz-feedback";
    quizEl.appendChild(feedback);
  }

  function pick(i, btn, optionsDiv, item) {
    var buttons = optionsDiv.querySelectorAll("button");
    buttons.forEach(function (b) { b.disabled = true; });
    var feedback = quizEl.querySelector(".quiz-feedback");

    if (i === item.answer) {
      btn.classList.add("correct");
      feedback.textContent = "🎉 Correct! " + item.explain;
    } else {
      btn.classList.add("wrong");
      buttons[item.answer].classList.add("correct");
      feedback.textContent = "Not quite! " + item.explain;
    }

    var next = document.createElement("button");
    next.type = "button";
    next.className = "btn";
    next.style.border = "none";
    next.style.cursor = "pointer";
    next.style.font = "inherit";
    next.textContent = current < questions.length - 1 ? "Next Question ➡️" : "Play Again 🔁";
    next.addEventListener("click", function () {
      current = (current + 1) % questions.length;
      render();
    });
    quizEl.appendChild(next);
  }

  render();
})();
