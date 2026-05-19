import { useState } from "react";

import axios from "axios";

import { useNavigate, Link }
from "react-router-dom";

function Signup() {

    const navigate = useNavigate();

    const [formData, setFormData] =
    useState({

        name: "",
        email: "",
        password: ""

    });

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
            e.target.value

        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await axios.post(

                "https://siddhi-gupta-186-fsd-ese-ai-based-smart.onrender.com/api/auth/signup",

                formData
            );

            alert("Signup Successful");

            navigate("/");

        } catch (error) {

            alert("Signup Failed");
        }
    };

    return (

        <div className="container">

            <form
                className="form"
                onSubmit={handleSubmit}
            >

                <h2>Signup</h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Signup
                </button>

                <p>

                    Already have account?

                    <Link to="/">
                        Login
                    </Link>

                </p>

            </form>

        </div>
    );
}

export default Signup;