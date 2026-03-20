import React from "react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center text-center p-10 flex-grow">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">
        Bank Document Analyzer & Chatbot
      </h1>
      <p className="text-lg text-gray-700 max-w-2xl mb-6">
        Analyze bank documents for financial insights, fraud detection, and credit score assessment.
        Use our chatbot for assistance and queries.
      </p>

      {/* Action Buttons */}
      <div className="flex gap-6">
        <button
          onClick={() => navigate("/chatbot")}
          className="bg-blue-500 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-blue-600 transition-all shadow-md"
        >
          Try Chatbot
        </button>
        <button
          onClick={() => navigate("/upload")}
          className="bg-green-500 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-green-600 transition-all shadow-md"
        >
          Analyze Documents
        </button>
      </div>
    </div>
  );
};

export default HomePage;
