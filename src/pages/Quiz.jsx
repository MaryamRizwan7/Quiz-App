import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Question from "../components/Question.jsx";

const questions = [
    {
        id: 1,
        question: "What is the capital of France?",
        options: ["Paris", "London", "Berlin", "Madrid"],
        answer: "Paris",
    },
    {
        id: 2,
        question: "Which language runs in the browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        answer: "JavaScript",
    },
    {
        id: 3,
        question: "What does CSS stand for?",
        options: [
            "Central Style Sheets",
            "Cascading Style Sheets",
            "Cascading Simple Sheets",
            "Cars SUVs Sailboats",
        ],
        answer: "Cascading Style Sheets",
    },
    {
        id: 4,
        question: "What year was React released?",
        options: ["2013", "2015", "2010", "2018"],
        answer: "2013",
    },
    {
        id: 5,
        question: "What is 2 + 2?",
        options: ["3", "4", "22", "5"],
        answer: "4",
    },
];

function Quiz() {
    const [current, setCurrent] = useState(0);
    const [score, setScore] = useState(0);
    const [selected, setSelected] = useState("");
    const navigate = useNavigate();

    const handleNext = () => {
        if (selected === questions[current].answer) {
            setScore(score + 1);
        }

        if (current + 1 < questions.length) {
            setCurrent(current + 1);
            setSelected("");
        } else {
            navigate("/result", { state: { score } });
        }
    };

    const handlePrev = () => {
        if (current > 0) setCurrent(current - 1);
    };

    return (
        <div>
            <Question
                question={questions[current]}
                selected={selected}
                setSelected={setSelected}
            />

            <div style={{ marginTop: "20px" }}>
                <button onClick={handlePrev} disabled={current === 0}>
                    Previous
                </button>
                <button onClick={handleNext} style={{ marginLeft: "10px" }}>
                    {current === questions.length - 1 ? "Finish" : "Next"}
                </button>
            </div>
        </div>
    );
}

export default Quiz;