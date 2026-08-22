function EmptyChat() {
    return (
        <div className="empty-chat">
            <div className="empty-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="2" y="3" width="20" height="14" rx="2"/>
                    <path d="M8 21h8M12 17v4"/>
                </svg>
            </div>

            <h1>Hi, I'm your Resume AI</h1>
            <p>Ask me anything about my background and experience.</p>
            <p>Powered by RAG + Groq + FastAPI + React</p>
        </div>
    );
}

export default EmptyChat;