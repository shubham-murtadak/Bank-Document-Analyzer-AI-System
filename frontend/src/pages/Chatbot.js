import React, { useState } from "react";

const Chatbot = () => {
  const [chatMessages, setChatMessages] = useState([]);
  const [userMessage, setUserMessage] = useState("");
  const sessionId = Math.random().toString(36).substring(7);

  const sendMessage = async () => {
    if (!userMessage.trim()) return;

    setChatMessages([...chatMessages, { text: userMessage, isUser: true }]);
    setUserMessage("");

    try {
      const response = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: sessionId, message: userMessage }),
      });

      const data = await response.json();
      setChatMessages((prev) => [...prev, { text: data.response, isUser: false }]);
    } catch (error) {
      console.error("Error:", error);
      setChatMessages((prev) => [...prev, { text: "Sorry, an error occurred.", isUser: false }]);
    }
  };

  return (
    <div className="flex justify-center items-start min-h-screen pt-10 bg-gray-100">
      <div className="bg-white p-8 border rounded-lg shadow-2xl w-full max-w-2xl">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Chat with Assistant
        </h2>

        {/* Chat Display */}
        <div className="h-96 overflow-y-auto border p-4 mb-4 rounded bg-gray-50">
          {chatMessages.map((msg, index) => (
            <div
              key={index}
              className={`p-4 my-2 w-fit max-w-lg break-words rounded-lg ${
                msg.isUser
                  ? "ml-auto bg-blue-500 text-white text-right"
                  : "mr-auto bg-gray-200 text-gray-800 text-left"
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        {/* Input and Send Button */}
        <div className="flex gap-3">
          <input
            type="text"
            value={userMessage}
            onChange={(e) => setUserMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button
            onClick={sendMessage}
            className="bg-green-500 text-white px-5 py-3 rounded-lg hover:bg-green-600 transition-all"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
