import { useState } from "react";

import axios from "axios";

function ComplaintForm({ fetchComplaints }) {

    const [complaint, setComplaint] =
    useState({

        name: "",
        email: "",
        title: "",
        description: "",
        category: "",
        location: "",
        status: "Pending"

    });

    const token =
    localStorage.getItem("token");

    const handleChange = (e) => {

        setComplaint({

            ...complaint,

            [e.target.name]:
            e.target.value

        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await axios.post(

                "https://siddhi-gupta-186-fsd-ese-ai-based-smart.onrender.com/api/complaints",

                complaint,

                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            alert("Complaint Added");

            fetchComplaints();

        } catch (error) {

            alert("Error Adding Complaint");
        }
    };

    return (

        <form
            className="form"
            onSubmit={handleSubmit}
        >

            <h2>Add Complaint</h2>

            <input
                name="name"
                placeholder="Name"
                onChange={handleChange}
                required
            />

            <input
                name="email"
                type="email"
                placeholder="Email"
                onChange={handleChange}
                required
            />

            <input
                name="title"
                placeholder="Complaint Title"
                onChange={handleChange}
                required
            />

            <textarea
                name="description"
                placeholder="Complaint Description"
                onChange={handleChange}
                required
            />

            <input
                name="category"
                placeholder="Complaint Category"
                onChange={handleChange}
                required
            />

            <input
                name="location"
                placeholder="Location"
                onChange={handleChange}
                required
            />

            <button type="submit">
                Add Complaint
            </button>

        </form>
    );
}

export default ComplaintForm;