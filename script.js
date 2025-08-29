document.addEventListener('DOMContentLoaded', () => {

    const startBtn = document.getElementById("start-button");
    const quizContainer = document.getElementById("quiz-container");
    const questionContainer = document.getElementById("question-container");
    const questionText = document.getElementById("question-text");
    const choicesList = document.getElementById("choices-list");
    const nextButton = document.getElementById("next-button");
    const resultContainer = document.getElementById("result-container");
    const restartButton = document.getElementById("restart-button");
    const scoreDisplay = document.getElementById("Score");

    let questions = [];
    let currentQuestionIndex = 0;
    let score = 0;

    startBtn.addEventListener('click', startQuiz);
    nextButton.addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    });

    restartButton.addEventListener("click", () => {
        currentQuestionIndex = 0;
        score = 0;
        startQuiz();
    });

    function startQuiz() {
        startBtn.classList.add('hidden');
        resultContainer.classList.add('hidden');
        questionContainer.classList.remove('hidden');

        fetch("https://opentdb.com/api.php?amount=5&type=multiple")
            .then(response => response.json())
            .then(data => {
                questions = data.results.map(q => {
                    const allChoices = [...q.incorrect_answers, q.correct_answer];
                    return {
                        question: decodeHTML(q.question),
                        choices: shuffleArray(allChoices.map(decodeHTML)),
                        answer: decodeHTML(q.correct_answer)
                    };
                });
                currentQuestionIndex = 0;
                score = 0;
                showQuestion();
            })
            .catch(error => {
                questionText.textContent = "Failed to load questions.";
                console.error("Error fetching quiz:", error);
            });
    }

    function showQuestion() {
        nextButton.classList.add('hidden');
        const current = questions[currentQuestionIndex];
        questionText.textContent = current.question;
        choicesList.innerHTML = "";

        current.choices.forEach(choice => {
            const li = document.createElement('li');
            li.textContent = choice;
            li.addEventListener('click', () => selectAnswer(choice));
            choicesList.appendChild(li);
        });
    }

    function selectAnswer(choice) {
    const correctAnswer = questions[currentQuestionIndex].answer;

    Array.from(choicesList.children).forEach(li => {
        if (li.textContent === correctAnswer) {
            li.classList.add("correct"); // Always show the correct one
        } else if (li.textContent === choice) {
            li.classList.add("wrong"); // Mark the selected wrong one
        }
        li.style.pointerEvents = "none"; // Disable further clicks
    });

    if (choice === correctAnswer) {
        score++;
    }

    nextButton.classList.remove("hidden");
}

    function showResult() {
        questionContainer.classList.add('hidden');
        resultContainer.classList.remove('hidden');
        scoreDisplay.textContent = `${score} out of ${questions.length}`;
    }

    function shuffleArray(array) {
        return array.sort(() => Math.random() - 0.5);
    }

    function decodeHTML(html) {
        const txt = document.createElement("textarea");
        txt.innerHTML = html;
        return txt.value;
    }
});