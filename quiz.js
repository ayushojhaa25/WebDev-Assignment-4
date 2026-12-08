// Prompt Quizzer

const quizQuestions = [
    {
        question: "What is HTML?",
        answer: "hypertext markup language"
    },
    {
        question: "What is CSS?",
        answer: "cascading style sheets"
    },
    {
        question: "What is 10 + 20?",
        answer: "30"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    },
    {
        question: "What is the full form of CPU?",
        answer: "central processing unit"
    }
];

function runQuiz() {

    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(quizQuestions[i].question);

        userAnswer = (userAnswer || "").toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {

            alert("Correct Answer!");
            score++;

        } else {

            alert("Wrong Answer! Correct Answer: "
            + quizQuestions[i].answer);

        }
    }

    alert("Quiz Completed!\nYour Score: "
    + score + " out of " + quizQuestions.length);
}

runQuiz();