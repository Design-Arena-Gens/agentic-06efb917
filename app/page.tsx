"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { CONTACT_NUMBER, generateAssistantReply } from "../lib/assistant";

type Role = "assistant" | "user";

type ChatMessage = {
  id: number;
  role: Role;
  text: string;
  timestamp: string;
};

function createTimestamp(): string {
  const now = new Date();
  return now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function createMessage(id: number, role: Role, text: string): ChatMessage {
  return { id, role, text, timestamp: createTimestamp() };
}

export default function HomePage() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    createMessage(
      1,
      "assistant",
      `Welcome to Shaad Salon Sir 😊 Hum hair cutting, beard grooming, facial aur hair spa jaise services provide karte hain. Kisi bhi madad ya booking ke liye please ${CONTACT_NUMBER} par call karein.`
    ),
  ]);
  const [input, setInput] = useState("");
  const messageId = useRef(2);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMessage = createMessage(messageId.current++, "user", trimmed);
    const reply = generateAssistantReply(trimmed);
    const assistantMessage = createMessage(messageId.current++, "assistant", reply);
    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setInput("");
  };

  return (
    <main>
      <div className="chat-container">
        <div className="brand-header">
          <div className="brand-avatar">SS</div>
          <div className="brand-text">
            <h1>Shaad Salon Assistant</h1>
            <p>Smart, polite & helpful salon buddy</p>
          </div>
        </div>

        <div className="messages" ref={scrollRef}>
          {messages.map((message) => (
            <div key={message.id} className={`message ${message.role}`}>
              <div className="role">{message.role === "assistant" ? "AI" : "You"}</div>
              <div>
                <div className="bubble">{message.text}</div>
                <div className="message-time">{message.timestamp}</div>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Apna sawal yahan likhein..."
            value={input}
            onChange={(event) => setInput(event.target.value)}
            aria-label="Customer message"
          />
          <button type="submit">Send</button>
        </form>
      </div>
    </main>
  );
}
