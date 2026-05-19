import { useState } from "react";

import axios from "axios";

function AIAnalyzer() {

    const [complaint, setComplaint] =
    useState("");

    const [result, setResult] =
    useState("");

    const handleAnalyze = async () => {

        try {

            const res = await axios.post(

                "https://siddhi-gupta-186-fsd-ese-ai-based-smart.onrender.com/api/ai/analyze",

                {
                    complaint
                }
            );

            setResult(res.data.result);

        } catch (error) {

            alert("AI Analysis Failed");
        }
    };

    return (

        <div className="card">

            <h2>
                AI Complaint Analyzer
            </h2>

            <textarea

                placeholder=
                "Enter Complaint"

                onChange={(e) =>
                setComplaint(
                    e.target.value
                )}

            />

            <button onClick={handleAnalyze}>
                Analyze Complaint
            </button>

            <pre className="ai-output">

                {result}

            </pre>

        </div>
    );
}

export default AIAnalyzer;