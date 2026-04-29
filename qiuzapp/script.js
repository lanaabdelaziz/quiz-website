const quiz = [
  {q:"What does HTML stand for?", a:["Hyper Text Markup Language","High Tool Machine Language","Home Tool Markup"], correct:0},
  {q:"Which language is used for styling?", a:["HTML","CSS","Python"], correct:1},
  {q:"JavaScript is used for?", a:["Structure","Interactivity","Database"], correct:1},
  {q:"Which is a programming language?", a:["CSS","JavaScript","HTML"], correct:1},
  {q:"JS comment symbol?", a:["//","#","<!--"], correct:0},
  {q:"Who created JavaScript?", a:["Microsoft","Netscape","Google"], correct:1},
  {q:"Paragraph tag?", a:["<p>","<h1>","<div>"], correct:0},
  {q:"CSS stands for?", a:["Color Style","Cascading Style Sheets","Creative Style"], correct:1},
  {q:"Connect JS file?", a:["<link>","<script>","<js>"], correct:1},
  {q:"Console output?", a:["print()","log()","console.log()"], correct:2}
];

let current = 0;
let score = 0;
let time = 10;
let timer;

function startQuiz() {
  document.querySelector(".start-screen").style.display = "none";
  document.querySelector(".quiz").style.display = "flex";
  loadQuestion();
}

function loadQuestion() {
  resetTimer();

  let q = quiz[current];
  document.getElementById("question").innerText = q.q;

  let answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  q.a.forEach((text, i) => {
    let btn = document.createElement("button");
    btn.innerText = text;
    btn.className = "option";
    btn.onclick = () => select(i);
    answersDiv.appendChild(btn);
  });

  updateProgress();
}

function select(i) {
  clearInterval(timer);

  let correct = quiz[current].correct;
  let buttons = document.querySelectorAll(".option");

  buttons.forEach((b, index) => {
    if(index === correct) b.classList.add("correct");
    else b.classList.add("wrong");
  });

  if(i === correct) score++;

  setTimeout(next, 1000);
}

function next() {
  current++;
  if(current >= quiz.length) return endQuiz();
  loadQuestion();
}

function updateProgress() {
  let percent = (current / quiz.length) * 100;
  document.querySelector(".progress-bar").style.width = percent + "%";
}

function resetTimer() {
  clearInterval(timer);
  time = 10;
  document.getElementById("time").innerText = time;

  timer = setInterval(() => {
    time--;
    document.getElementById("time").innerText = time;
    if(time === 0) {
      clearInterval(timer);
      next();
    }
  },1000);
}

function endQuiz() {
  document.querySelector(".quiz").style.display = "none";
  document.querySelector(".end-screen").style.display = "flex";

  let percent = (score / quiz.length) * 100;

  document.getElementById("result").innerText =
    "Score: " + score + "/" + quiz.length;

  if(percent >= 80) document.getElementById("rank").innerText = "Excellent";
  else if(percent >= 50) document.getElementById("rank").innerText = "Good";
  else document.getElementById("rank").innerText = "Fail";
}

function restart() {
  current = 0;
  score = 0;
  document.querySelector(".end-screen").style.display = "none";
  document.querySelector(".start-screen").style.display = "flex";
}