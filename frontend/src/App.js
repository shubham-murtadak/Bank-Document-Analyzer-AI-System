import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import UploadDoc from "./pages/UploadDoc";
import Chatbot from "./pages/Chatbot";

const App = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {/* Navbar */}
        <nav className="bg-blue-500 text-white p-4 flex justify-between">
          <div className="text-lg font-semibold">Bank Document Analyzer</div>
          <div className="space-x-6">
            <Link className="hover:underline" to="/">Home</Link>
            <Link className="hover:underline" to="/upload">Upload Document</Link>
            <Link className="hover:underline" to="/chatbot">Chatbot</Link>
          </div>
        </nav>

        {/* Routes */}
        <div className="flex-grow p-6">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/upload" element={<UploadDoc />} />
            <Route path="/chatbot" element={<Chatbot />} />
          </Routes>
        </div>

        {/* Footer */}
        <footer className="bg-gray-200 text-center py-4">
          <p className="text-gray-600">&copy; {new Date().getFullYear()} Bank Document Analyzer. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
};

export default App;
