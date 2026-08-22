import ReactMarkdown from "react-markdown";
import { IoCopyOutline } from "react-icons/io5";

function ChatMessage({ role, text }) {
    const isUser = role === "user";

    const copyMessage = async () => {
        try {
            await navigator.clipboard.writeText(text);
        } catch (err) {
            console.error("Failed to copy message", err);
        }
    };

    return (
        <div className={`message ${isUser ? "user-message" : "bot-message"}`}>
            <div className={`avatar ${isUser ? "avatar-user" : "avatar-bot"}`}>
                {isUser ? "👤" : "🤖"}
            </div>

            <div className="message-content">
                {role === "assistant" ? (
                    <>
                        <ReactMarkdown>{text}</ReactMarkdown>
                        <button
                            className="copy-btn"
                            onClick={copyMessage}
                            title="Copy response"
                            aria-label="Copy response"
                        >
                            <IoCopyOutline />
                        </button>
                    </>
                ) : (
                    text
                )}
            </div>
        </div>
    );
}

export default ChatMessage;