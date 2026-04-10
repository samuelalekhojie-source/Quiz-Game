//  1. DARK MODE TOGGLE

var htmlEl = document.documentElement;

// if the user saved a preference last time apply it now
var savedTheme = localStorage.getItem("theme");

if (savedTheme) {
  htmlEl.setAttribute("data-theme", savedTheme);
}

// when the toggle is clicked, flip the theme
document.getElementById("themeToggle").addEventListener("click", function () {

  // 1. asking it to get the current theme
  var current = htmlEl.getAttribute("data-theme");

  // 2. Toggle the value 
  var next = current === "dark" ? "light" : "dark"; // Uses a ternary operator to flip the theme. If the current theme is 'dark', it sets the next variable to 'light'. Otherwise, it sets it to 'dark'.
  
  // 3. Apply the new theme
  htmlEl.setAttribute("data-theme", next); // Updates the data-theme attribute on the <html> tag with the new value. The CSS (e.g., html[data-theme="dark"] { ... }) uses this attribute to change the colors.
  
  // 4. Save to localStorage
  localStorage.setItem("theme", next) // Saves the next value into the browser's localStorage under the key 'theme'. This ensures that if the user refreshes or returns to the site, the site can check this value and apply the same theme.
})

// 2. QUIZ DATA 

var questions = [
  {
    question: "What colour do you get when you mix red and blue?",
    options : ["Green", "Purple", "Orange", "Brown"],
    correct: 1,
  },
  {
    question: "How many legs does a spider have?",
    options: ["6", "4", "10", "8"],
    correct: 3,
  },
  {
    question: "Which planet is  closest to the Sun?",
    options: ["Earth", "Venus", "Mercury", "Mars"],
    correct: 2,
  },
  {
    question: "What do caterpillars turn into?",
    options: ["Bees", "Butterflies", "Beetles", "Moths"],
    correct: 1,
  },
  {
    question: "How many sides does a triangle have?",
    options: ["4", "2", "5", "3"],
    correct: 3,
  },
  {
    question: "What is the biggest ocean on Earth?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    correct: 3,
  },
  {
    question: "Which animal is known as the King of the Jungle?",
    options: ["Tiger", "Elephant", "Lion", "Gorilla"],
    correct: 2,
  },
  {
    question: "How many colours are in a rainbow?",
    options: ["5", "8", "7", "6"],
    correct: 2,
  },
];

// 3. STATE — the quiz's memory

var CurrentQuestion = 0;
var score = 0;
var hasAnswered = false;

// 4. SHOW SCREEN — Hides all screens, then reveals the one you want.

function showScreen(screenId) {
  document.getElementById("start-screen").classList.add("hidden");
  document.getElementById("quiz-screen").classList.add("hidden");
  document.getElementById("result-screen").classList.add("hidden");
  document.getElementById(screenId).classList.remove("hidden");
}

// 5. LOAD QUESTION — Updates the next inside the existing HTML elements — no HTML is built inside the JS.

function loadQuestion(){
  var q = questions[currentQuestion];

  // put the question text into the <p> tag

  document.getElementById("questionText").textContent = q.question;

  // put each option into it <span> inside each button 

  document.getElementById("opt0").textContent = q.options[0];
  document.getElementById("opt1").textContent = q.options[1];
  document.getElementById("opt2").textContent = q.options[2];
  document.getElementById("opt3").textContent = q.options[3];

  // reset all button colours back to plain grey

  document.getElementById("btn0").className = "option-btn";
  document.getElementById("btn1").className = "option-btn";
  document.getElementById("btn2").className = "option-btn";
  document.getElementById("btn3").className = "option-btn";

  // re-enable all buttons (they were disabled after last answer)

  document.getElementById("btn0").disabled = false; 
  document.getElementById("btn1").disabled = false; 
  document.getElementById("btn2").disabled = false; 
  document.getElementById("btn3").disabled = false; 

  // update the "Question X of 8" label

  document.getElementById("qCounter").textContent = "Qestions " + (currentQuestion + 1) + " of " + questions.length;

  // update the score badge

  document.getElementById("scorePill").textContent = score + " pts";

  // move the progress bar 

  var pct = (currentQuestion / questions.length) * 100;
  document.getElementById("progressFill").style.width = pct + "%";

  // clear and hide the feedback message

  var fb = document.getElementById("feedback");
  fb.textContent = "";
  fb.className = "feedback";

  // hide the next button

  document.getElementById("nextBtn").classList.add("hidden-btn");

  // reset the answered guard
  hasAnswered = false;
}

// 6. PICK ANSWER — Called when any option button is clicked.

function pickAnswer(chosenIndex) {

  // stop double-clicking

  if (hasAnswered) {
    return;
  }
  hasAnswered = true;

  var correctIndex = questions[currentQuestion].correct;

  // lock all four buttons

  document.getElementById("btn0").disabled = true;
  document.getElementById("btn1").disabled = true;
  document.getElementById("btn2").disabled = true;
  document.getElementById("btn3").disabled = true;

  var fb = document.getElementById("feedback");

  if (chosenIndex === correctIndex) {
    score = score + 1;
    document.getElementById("btn" + chosenIndex).classList.add("correct");
    fb.textContent = "✓ Correct! Well done!";
    fb.className = "feedback visible correct-msg";
  } else {
    document.getElementById("btn" + chosenIndex).classList.add("wrong");
    document.getElementById("btn" + correctIndex).classList.add("correct");
    fb.textContent = "✗ Not quite — the correct answer is highlighted.";
    fb.className = "feedback visible wrong-msg";
  }

  // Update score badge immediately 

  document.getElementById("scorePill").textContent = score + " pts";

  // update next button label

  var nextBtn = document.getElementById("nextBtn");
  if (currentQuestion + 1 < questions.length) {
    nextBtn.textContent = "Next question →";
  } else {
    nextBtn.textContent = "See results →";
  }

  // reveal next button
  nextBtn.classList.remove("hidden-btn")
}

// NEXT BUTTON

function goToNext() {
  currentQuestion = currentQuestion + 1;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

// SHOW RESULTS

function showResults() {
  var total = questions.length;
  var wrong = total - score;
  var percent = Math.round((score / total) * 100);

  var icon = "📚";
  if (percent === 100) {
    icon = "🏆";
  } else if (percent >= 75) {
    icon = "🌟";
  } else if (percent >= 50) {
    icon = "👍";
  }

  var message = "Keep learning — you'll do better next time!";
  if (percent === 100) {
    message = "Flawless! A perfect score!";
  } else if (percent >= 75) {
    message = "Brilliant work — almost perfect!";
  } else if (percent >= 50) {
    message = "Solid effort! Keep practising.";
  }

  document.getElementById("resultIcon").textContent = icon;
  document.getElementById("finalScore").textContent = score;
  document.getElementById("resultMessage").textContent = message;
  document.getElementById("statCorrect").textContent = score;
  document.getElementById("statWrong").textContent = wrong;
  document.getElementById("statPct").textContent = percent + "%";

  showScreen("result-screen");
}

// 9 START (Start button click)

document.getElementById("startBtn").addEventListener("click", function () {
  currentQuestion = 0;
  score = 0;
  showScreen("quiz-screen");
  loadQuestion();
});

// 10. RESTART  (Play again button click)

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  showScreen("start-screen")
}