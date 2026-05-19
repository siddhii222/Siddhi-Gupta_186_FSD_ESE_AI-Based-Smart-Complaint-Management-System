import { useState } from "react";

import axios from "axios";

function Chatbot() {

    const [message, setMessage] =
    useState("");

    const [reply, setReply] =
    useState("");

    const askAI = async () => {

        try {

            const res = await axios.post(

                "https://siddhi-gupta-186-fsd-ese-ai-based-smart.onrender.com/api/ai/analyze",

                {
                    complaint: message
                }
            );

            setReply(res.data.result);

        } catch (error) {

            alert("AI Chat Failed");
        }
    };

    return (

        <div className="chatbox">

            <h2>
                AI Complaint Assistant
            </h2>

            <textarea

                placeholder=
                "Ask Complaint Related Query"

                onChange={(e) =>
                setMessage(
                    e.target.value
                )}

            />

            <button onClick={askAI}>
                Ask AI
            </button>

            <pre className="ai-output">

                {reply}

            </pre>

        </div>
    );
}

export default Chatbot;