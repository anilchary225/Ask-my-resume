import { useState } from "react";

function ChatInput({ onSend, loading }) {
    const [text, setText] = useState("");

    const send = () => {
        if (loading || !text.trim()) return;
        onSend(text);
        setText("");
    };

    return (
        <div className="chat-input">
            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter" && !loading) send();
                }}
                placeholder="Ask about my skills, experience, or projects…"
                disabled={loading}
            />

            <button onClick={send} disabled={loading} aria-label="Send message">
                {/* Send icon */}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
            </button>
        </div>
    );
}

export default ChatInput;