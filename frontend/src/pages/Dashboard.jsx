import { useEffect, useState } from "react";

import axios from "axios";

import ComplaintForm from "../components/ComplaintForm";

import ComplaintList from "../components/ComplaintList";

import SearchFilter from "../components/SearchFilter";

import AIAnalyzer from "../components/AIAnalyzer";

import Chatbot from "../components/Chatbot";

function Dashboard() {

    const [complaints, setComplaints] =
    useState([]);

    const token =
    localStorage.getItem("token");

    const fetchComplaints = async () => {

        try {

            const res = await axios.get(

                "https://siddhi-gupta-186-fsd-ese-ai-based-smart.onrender.com/api/complaints",

                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            setComplaints(res.data);

        } catch (error) {

            console.log(error);
        }
    };

    useEffect(() => {

        fetchComplaints();

    }, []);

    const deleteComplaint =
    async (id) => {

        try {

            await axios.delete(

                `https://siddhi-gupta-186-fsd-ese-ai-based-smart.onrender.com/api/complaints/${id}`,

                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            fetchComplaints();

        } catch (error) {

            console.log(error);
        }
    };

    const updateStatus =
    async (id) => {

        try {

            await axios.put(

                `https://siddhi-gupta-186-fsd-ese-ai-based-smart.onrender.com/api/complaints/${id}`,

                {
                    status: "Resolved"
                },

                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            fetchComplaints();

        } catch (error) {

            console.log(error);
        }
    };

const searchComplaint =
async (value) => {

    try {

        const res = await axios.get(

            `https://siddhi-gupta-186-fsd-ese-ai-based-smart.onrender.com/api/complaints/search?search=${value}`,

            {
                headers: {
                    Authorization: token
                }
            }
        );

        setComplaints(res.data);

    } catch (error) {

        console.log(error);
    }
};

    return (

        <div className="dashboard">

            <h1>
                AI Smart Complaint
                Management System
            </h1>

            <ComplaintForm
                fetchComplaints=
                {fetchComplaints}
            />

            <SearchFilter
                searchComplaint=
                {searchComplaint}
            />

            <ComplaintList

                complaints={complaints}

                deleteComplaint=
                {deleteComplaint}

                updateStatus=
                {updateStatus}
            />

            <AIAnalyzer />

            <Chatbot />

        </div>
    );
}

export default Dashboard;