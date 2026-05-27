const quizData = [
{
    question: "Which language is used for web pages?",
    A: "Python",
    B: "HTML",
    C: "C",
    D: "Java",
    correct: "B"
},
{
    question: "Which is used for styling?",
    A: "CSS",
    B: "HTML",
    C: "C++",
    D: "SQL",
    correct: "A"
},
{
    question: "JavaScript is used for?",
    A: "Database",
    B: "Styling",
    C: "Interactivity",
    D: "Operating System",
    correct: "C"
}
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    document.getElementById("question").innerText =
        quizData[currentQuestion].question;

    document.getElementById("A").innerText =
        quizData[currentQuestion].A;

    document.getElementById("B").innerText =
        quizData[currentQuestion].B;

    document.getElementById("C").innerText =
        quizData[currentQuestion].C;

    document.getElementById("D").innerText =
        quizData[currentQuestion].D;
}

function checkAnswer(answer) {
    if(answer === quizData[currentQuestion].correct) {
        score++;
    }
}

function nextQuestion() {
    currentQuestion++;

    if(currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        document.querySelector(".quiz-container").innerHTML =
            "<h1>Your Score: " + score + "/" + quizData.length + "</h1>";
    }
}

loadQuestion();