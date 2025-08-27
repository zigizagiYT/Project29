document.addEventListener('DOMContentLoaded', () => {
    const quizForm = document.getElementById('quiz-form');
    const quizResults = document.getElementById('quiz-results');
    const correctAnswers = {
        q1: 'a',
        q2: 'b',
        q3: 'c',
        q4: 'd',
        q5: 'b'
    };

    // Load previous score if it exists
    const previousScore = localStorage.getItem('quizScore');
    if (previousScore) {
        quizResults.innerHTML = `<p>Your previous score was: ${previousScore}/5</p>`;
    }

    quizForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let score = 0;
        const userAnswers = {
            q1: quizForm.q1.value,
            q2: quizForm.q2.value,
            q3: quizForm.q3.value,
            q4: quizForm.q4.value,
            q5: quizForm.q5.value
        };

        // Reset styles
        const questions = quizForm.querySelectorAll('.quiz-question');
        questions.forEach(q => {
            q.classList.remove('correct', 'incorrect');
        });

        let resultsHTML = '<h2>Quiz Results</h2>';
        for (const question in userAnswers) {
            const questionElement = document.querySelector(`input[name="${question}"]`).closest('.quiz-question');
            if (userAnswers[question] === correctAnswers[question]) {
                score++;
                questionElement.classList.add('correct');
            } else {
                questionElement.classList.add('incorrect');
            }
        }

        resultsHTML += `<p>You scored ${score} out of 5.</p>`;
        localStorage.setItem('quizScore', score);

        resultsHTML += '<h3>Explanations:</h3>';
        resultsHTML += `
            <ol>
                <li><strong>Reactive Machine:</strong> Deep Blue is a classic example of a reactive machine. It reacts to the current state of the board without remembering past moves.</li>
                <li><strong>Limited Memory:</strong> Self-driving cars use limited memory to track the speed and direction of other vehicles over a short period.</li>
                <li><strong>Theory of Mind:</strong> Understanding emotions and intentions is the key characteristic of Theory of Mind AI, which is still in the research phase.</li>
                <li><strong>Self-Awareness:</strong> True self-aware, conscious AI is currently the realm of science fiction.</li>
                <li><strong>Cannot form memories:</strong> The defining limitation of reactive machines is their inability to store memories or learn from past experiences.</li>
            </ol>
        `;

        resultsHTML += '<button id="retake-quiz">Retake Quiz</button>';
        quizResults.innerHTML = resultsHTML;

        document.getElementById('retake-quiz').addEventListener('click', () => {
            quizForm.reset();
            quizResults.innerHTML = '';
            questions.forEach(q => {
                q.classList.remove('correct', 'incorrect');
            });
        });
    });

    // Add some styles for the results
    const style = document.createElement('style');
    style.textContent = `
        .quiz-question.correct {
            border-left: 5px solid green;
            padding-left: 10px;
        }
        .quiz-question.incorrect {
            border-left: 5px solid red;
            padding-left: 10px;
        }
        #quiz-results {
            margin-top: 2rem;
        }
    `;
    document.head.appendChild(style);
});
