import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { FaRobot, FaPaperPlane } from "react-icons/fa";

const responses = {
  hi: "Hello! I'm Sk-Bot 🤖. Ask me about projects, skills, or resume.",
  hello: "Hi there! 👋 How can I assist you?",
  projects: "Here are my projects 🚀 (click button below to view).",
  skills: "I’m skilled in React, JavaScript, Python, IoT, and more!",
  resume: "Click below to download my resume 📄.",
  contact: "You can reach me via the Contact section 📬.",
  github: "Check my GitHub for code samples 🖥️.",
  experience: "Here's a summary of my experience 🧑‍💻.",
  default: "Hmm 🤔 I didn't catch that. Try keywords like 'projects', 'resume', or 'skills'."
};

const suggestions = ["Projects", "Skills", "Resume", "Contact", "GitHub", "Experience"];

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("chatHistory");
    return saved ? JSON.parse(saved) : [{ from: "bot", text: "Hi! I'm your assistant 🤖", time: new Date() }];
  });
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
    localStorage.setItem("chatHistory", JSON.stringify(messages));
  }, [messages]);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const getResponse = (userInput) => {
    const text = userInput.toLowerCase();
    if (text.includes("project")) return responses.projects;
    if (text.includes("resume") || text.includes("cv")) return responses.resume;
    if (text.includes("skill") || text.includes("tech")) return responses.skills;
    if (text.includes("contact") || text.includes("connect")) return responses.contact;
    if (text.includes("github") || text.includes("code")) return responses.github;
    if (text.includes("experience") || text.includes("work")) return responses.experience;
    if (text.includes("hi") || text.includes("hello")) return responses.hello;
    return responses.default;
  };

  const addBotResponse = (reply) => {
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, { from: "bot", text: reply, time: new Date() }]);
    }, 800);
  };

  const handleSend = (msg = input) => {
    if (!msg.trim()) return;
    const userMsg = { from: "user", text: msg.trim(), time: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    const botReply = getResponse(msg.trim());
    addBotResponse(botReply);
  };

  const handleSuggestionClick = (sugg) => {
    handleSend(sugg);
    // Try to scroll to a matching section id (e.g. "projects", "skills", "resume", "contact", "github")
    // If the element doesn't exist, the optional chaining prevents errors.
    scrollToSection(sugg.toLowerCase());
  };

  return (
    <>
      <div
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: "fixed",
          bottom: "25px",
          right: "25px",
          background: "#00d9ff",
          color: "#fff",
          padding: "14px",
          borderRadius: "50%",
          cursor: "pointer",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
          zIndex: 999
        }}
      >
        💬
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            position: "fixed",
            bottom: "100px",
            right: "30px",
            width: "340px",
            maxHeight: "500px",
            background: "#ffffff",
            borderRadius: "16px",
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.2)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            zIndex: 999
          }}
        >
          {/* Header */}
          <div
            style={{
              background: "#00d9ff",
              color: "#fff",
              padding: "12px",
              fontWeight: "bold",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "1rem"
            }}
          >
            <FaRobot style={{ marginRight: 8 }} /> Sk-Bot - Assistant
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              padding: "10px",
              overflowY: "auto",
              fontSize: "0.9rem",
              background: "#f9f9f9"
            }}
          >
            {messages.map((msg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                style={{
                  textAlign: msg.from === "bot" ? "left" : "right",
                  marginBottom: "10px"
                }}
              >
                <div
                  style={{
                    display: "inline-block",
                    background: msg.from === "bot" ? "#eee" : "#00d9ff",
                    color: msg.from === "bot" ? "#000" : "#fff",
                    padding: "10px 14px",
                    borderRadius: "20px",
                    maxWidth: "80%",
                    fontSize: "0.9rem"
                  }}
                >
                  {msg.text}
                </div>
                <div style={{ fontSize: "0.65rem", color: "#777", marginTop: 4 }}>
                  {new Date(msg.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </div>
              </motion.div>
            ))}

            {isTyping && (
              <div style={{ textAlign: "left", marginBottom: "10px" }}>
                <div
                  style={{
                    display: "inline-block",
                    background: "#eee",
                    color: "#000",
                    padding: "10px 14px",
                    borderRadius: "20px",
                    fontSize: "0.9rem"
                  }}
                >
                  Typing...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions + Input */}
          <div style={{ padding: "10px", background: "#fff" }}>
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "6px" }}>
              {suggestions.map((sugg, i) => (
                <button
                  key={i}
                  onClick={() => handleSuggestionClick(sugg)}
                  style={{
                    background: "#e3f7ff",
                    border: "1px solid #00d9ff",
                    borderRadius: "20px",
                    padding: "4px 10px",
                    fontSize: "0.75rem",
                    color: "#00d9ff",
                    cursor: "pointer"
                  }}
                >
                  {sugg}
                </button>
              ))}
            </div>
            <div style={{ display: "flex" }}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask me anything..."
                style={{
                  flex: 1,
                  padding: "10px",
                  fontSize: "0.9rem",
                  border: "1px solid #ddd",
                  borderTopLeftRadius: "6px",
                  borderBottomLeftRadius: "6px",
                  outline: "none"
                }}
              />
              <button
                onClick={() => handleSend()}
                style={{
                  background: "#00d9ff",
                  color: "#fff",
                  padding: "0 14px",
                  border: "none",
                  borderTopRightRadius: "6px",
                  borderBottomRightRadius: "6px",
                  cursor: "pointer",
                  fontSize: "1rem"
                }}
              >
                <FaPaperPlane />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
};

export default ChatBot;
