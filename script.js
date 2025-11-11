const quoteDisplay = document.getElementById("quoteDisplay");
const quoteInput = document.getElementById("quoteInput");
const timerElement = document.getElementById("timer");
const accuracyElement = document.getElementById("accuracy");
const wpmElement = document.getElementById("wpm");
const themeSwitch = document.getElementById("themeSwitch");
const resetBtn = document.getElementById("resetBtn");
const retryBtn = document.getElementById("retryBtn");

let timer;
let timeLeft = 0;
let quote = "";
let startTime;
let isTestRunning = false;

// 🧠 Fetch a random quote from RapidAPI
async function fetchQuote() {
  quoteDisplay.innerText = "Fetching new quote...";
  try {
    const response = await fetch("https://quotes15.p.rapidapi.com/quotes/random/", {
      method: "GET",
      headers: {
        "X-RapidAPI-Key": "0483dd69c5msh1415eb297d6d810p1b903bjsn4abb4ca4633b",
        "X-RapidAPI-Host": "quotes15.p.rapidapi.com"
      }
    });

    const data = await response.json();
    quote = data.content || "Keep typing. Practice makes perfect!";
    quoteDisplay.innerText = quote;

    // Set time based on quote length (1s per 5 characters, min 15s)
    timeLeft = Math.max(15, Math.ceil(quote.length / 3));
    timerElement.innerText = timeLeft;
    quoteInput.value = "";
    quoteInput.disabled = false;
    quoteInput.focus();

    resetStats();
  } catch (error) {
    quote = "Practice makes perfect. Keep typing!";
    quoteDisplay.innerText = quote;
    timeLeft = 30;
    timerElement.innerText = timeLeft;
  }
}

function resetStats() {
  accuracyElement.innerText = "0%";
  wpmElement.innerText = "0";
  clearInterval(timer);
  isTestRunning = false;
}

function startTimer() {
  if (isTestRunning) return;

  isTestRunning = true;
  startTime = new Date();

  timer = setInterval(() => {
    timeLeft--;
    timerElement.innerText = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timer);
      quoteInput.disabled = true;
      calculateResult();
    }
  }, 1000);
}

function calculateResult() {
  const typedText = quoteInput.value.trim();
  const wordsTyped = typedText.split(" ").filter(Boolean).length;
  const timeTaken = (new Date() - startTime) / 60000;

  const correctChars = typedText
    .split("")
    .filter((char, idx) => char === quote[idx]).length;

  const accuracy = Math.round((correctChars / quote.length) * 100);
  const wpm = Math.round(wordsTyped / timeTaken);

  accuracyElement.innerText = accuracy + "%";
  wpmElement.innerText = wpm;
}

quoteInput.addEventListener("input", () => {
  startTimer();
});

// Theme switch
themeSwitch.addEventListener("change", () => {
  document.body.classList.toggle("dark-mode");
});

// Reset button
resetBtn.addEventListener("click", () => {
  quoteInput.value = "";
  resetStats();
  timerElement.innerText = timeLeft;
  quoteInput.disabled = false;
  quoteInput.focus();
});

// Retry button
retryBtn.addEventListener("click", () => {
  fetchQuote();
});

window.onload = fetchQuote;
