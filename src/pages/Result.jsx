import React from "react";
import { useLocation, Link } from "react-router-dom";

function Result() {
    const location = useLocation();
    const { score } = location.state || { score: 0 };

    return (
        <div>
            <h2>Your Score: {score} / 5</h2>
            <Link to="/">Retry Quiz</Link>
        </div>
    );
}

export default Result;