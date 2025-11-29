const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
canvas.width = 800;
canvas.height = 600;

let solarSystemData = {};
const apiUrl = 'https://api.le-systeme-solaire.net/rest/bodies/';
const challengeElement = document.getElementById('challenge');

const challenges = [
  {
    question: 'What is the largest planet in our solar system?',
    answer: 'jupiter',
  },
  {
    question: 'Which planet is known as the Red Planet?',
    answer: 'mars',
  },
  {
    question: 'What is the closest star to Earth?',
    answer: 'sun',
  },
];

async function fetchSolarSystemData() {
  const response = await fetch(apiUrl);
  const data = await response.json();
  solarSystemData = data.bodies.reduce((acc, body) => {
    acc[body.id] = body;
    return acc;
  }, {});
  startGame();
}

function startGame() {
  renderSpace();
  presentChallenge(0);
}

function renderSpace() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'white';
  ctx.fillRect(380, 280, 40, 40); // Simple placeholder for the Sun
}

function presentChallenge(index) {
  if (index >= challenges.length) {
    challengeElement.innerHTML = 'Congratulations, you have explored the cosmos!';
    return;
  }

  const challenge = challenges[index];
  challengeElement.innerHTML = `
    <p>${challenge.question}</p>
    <input type="text" id="answerInput" placeholder="Type your answer here">
    <button onclick="checkAnswer(${index})">Submit Answer</button>
  `;
}

function checkAnswer(index) {
  const answerInput = document.getElementById('answerInput');
  const givenAnswer = answerInput.value.toLowerCase().trim();

  if (givenAnswer === challenges[index].answer) {
    alert('Correct! Moving to the next challenge.');
    presentChallenge(index + 1);
  } else {
    alert('Incorrect. Please try again.');
  }
}

document.addEventListener('DOMContentLoaded', fetchSolarSystemData);