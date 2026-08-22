const questions = [
    "Tell me about yourself",
    "Summarize your resume",
    "What are your technical skills?",
    "Describe your internships",
    "What projects have you worked on?",
    "What is your education?",
    "What programming languages do you know?",
];

function SuggestedQuestions({ onSelect }) {
    return (
        <div className="suggested-questions">
            <h3>Try asking</h3>

            <div className="question-list">
                {questions.map((q) => (
                    <button
                        key={q}
                        className="question-btn"
                        onClick={() => onSelect(q)}
                    >
                        {q}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default SuggestedQuestions;