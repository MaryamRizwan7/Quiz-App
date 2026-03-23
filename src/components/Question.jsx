import React from "react";

function Question({ question, selected, setSelected }) {
    return (
        <div>
            <h2>{question.question}</h2>
            <ul style={{ listStyle: "none", padding: 0 }}>
                {question.options.map((opt) => (
                    <li key={opt} style={{ marginBottom: "10px" }}>
                        <label>
                            <input
                                type="radio"
                                name="option"
                                value={opt}
                                checked={selected === opt}
                                onChange={(e) => setSelected(e.target.value)}
                            />
                            {" "}{opt}
                        </label>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Question;