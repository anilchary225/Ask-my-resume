function TypingIndicator() {
    return (
        <div className="message bot-message">
            <div className="avatar avatar-bot" aria-hidden="true">🤖</div>
            <div className="message-content">
                <div className="typing">
                    <span />
                    <span />
                    <span />
                </div>
            </div>
        </div>
    );
}

export default TypingIndicator;