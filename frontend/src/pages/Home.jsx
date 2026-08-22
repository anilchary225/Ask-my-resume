import { useState, useEffect } from "react";
import api from "../services/api";

import Navbar from "../components/Navbar";
import EmptyChat from "../components/EmptyChat";
import SuggestedQuestions from "../components/SuggestedQuestions";
import ChatWindow from "../components/ChatWindow";
import ChatInput from "../components/ChatInput";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

function Home() {
    const [messages, setMessages] = useState(() => {
        const saved = localStorage.getItem("chat");
        return saved ? JSON.parse(saved) : [];
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        localStorage.setItem("chat", JSON.stringify(messages));
    }, [messages]);

    const sendMessage = async (question) => {
        const userMessage = { role: "user", content: question };
        setMessages((prev) => [...prev, userMessage]);
        setLoading(true);

        try {
            const res = await api.post("/chat", { question });
            const aiMessage = { role: "assistant", content: res.data.answer };
            setMessages((prev) => [...prev, aiMessage]);
        } catch (error) {
            setMessages((prev) => [
                ...prev,
                { role: "assistant", content: "Something went wrong. Please try again." },
            ]);
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const clearChat = () => {
        setMessages([]);
        localStorage.removeItem("chat");
    };

    return (
        <div className="app">
            <Sidebar clearChat={clearChat} />

            <div className="main">
                <Navbar />

                {messages.length === 0 ? (
                    <>
                        <EmptyChat />
                        <SuggestedQuestions onSelect={sendMessage} />
                    </>
                ) : (
                    <ChatWindow messages={messages} loading={loading} />
                )}

                <ChatInput onSend={sendMessage} loading={loading} />
                <Footer />
            </div>
        </div>
    );
}

export default Home;