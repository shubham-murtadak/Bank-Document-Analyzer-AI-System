import React, { useState } from "react";
import ReactMarkdown from "react-markdown";

const UploadDoc = () => {
  const [file, setFile] = useState(null);
  const [insights, setInsights] = useState(null);
  const [fraudDetection, setFraudDetection] = useState(null);
  const [creditScore, setCreditScore] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const uploadFile = async () => {
    if (!file) {
      alert("Please select a file first");
      return;
    }

    setLoading(true); // Show spinner

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://localhost:8000/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      setInsights(data.insights);
      setFraudDetection(data.fraud_detection);
      setCreditScore(data.credit_score);
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred while uploading the file");
    } finally {
      setLoading(false); // Hide spinner after processing
    }
  };

  return (
    <div className="bg-white p-6 border rounded-lg shadow-md max-w-3xl mx-auto mt-10">
      <h2 className="text-2xl font-bold text-blue-600 mb-4 text-center">Upload Bank Document</h2>

      {/* File Input */}
      <div className="flex flex-col items-center">
        <input
          type="file"
          onChange={handleFileChange}
          accept=".pdf"
          className="mb-4 w-full border p-2 rounded-md"
        />
        <button
          onClick={uploadFile}
          className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition-all flex items-center gap-2"
          disabled={loading}
        >
          {loading && <span className="loader"></span>}
          {loading ? "Uploading..." : "Upload"}
        </button>
      </div>

      {/* Show spinner when loading */}
      {/* {loading && <div className="flex justify-center mt-4"><span className="loader"></span></div>} */}

      {/* Display Results */}
      {!loading && insights && (
        <div className="mt-8 space-y-6">
          {/* Financial Insights */}
          <div className="bg-gray-100 p-4 rounded-md shadow">
            <h3 className="text-lg font-semibold text-blue-500 mb-2">Financial Insights</h3>
            <ReactMarkdown className="text-gray-800">{insights}</ReactMarkdown>
          </div>

          {/* Fraud Detection */}
          <div className="bg-red-100 p-4 rounded-md shadow">
            <h3 className="text-lg font-semibold text-red-600 mb-2">Fraud Detection Report</h3>
            <ReactMarkdown className="text-gray-800">
              {fraudDetection}
            </ReactMarkdown>
          </div>

          {/* Credit Score */}
          <div className="bg-green-100 p-4 rounded-md shadow">
            <h3 className="text-lg font-semibold text-green-600 mb-2">Credit Score Calculation</h3>
            <ReactMarkdown className="text-gray-800">{creditScore}</ReactMarkdown>
          </div>
        </div>
      )}

      {/* Loader CSS */}
      <style>{`
        .loader {
          border: 4px solid rgba(0, 0, 255, 0.2);
          border-left-color: blue;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default UploadDoc;
