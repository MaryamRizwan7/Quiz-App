import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Quiz from "./pages/Quiz.jsx";
import Result from "./pages/Result.jsx";

function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <h1>Simple Quiz App</h1>

      <Routes>
        <Route path="/" element={<Quiz />} />
        <Route path="/result" element={<Result />} />
      </Routes>

      <footer style={{ marginTop: "50px" }}>
        <Link to="/">Home</Link>
      </footer>
    </div>
  );
}

export default App;