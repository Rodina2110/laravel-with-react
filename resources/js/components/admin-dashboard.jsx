import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
    const [requests, setRequests] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchRequests = async () => {
            const token = localStorage.getItem("token");
        
            if (!token) {
                alert("No token found. Please log in again.");
                navigate("/login");
                return;
            }
        
            try {
                const response = await fetch("http://127.0.0.1:8000/api/requests", {
                    headers: {
                        "Authorization": `Bearer ${token}`,
                        "Accept": "application/json",  
                    },
                });
        
                const text = await response.text(); 
                console.log("Raw Response:", text);
        
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}: ${text}`);
                }
        
                const data = JSON.parse(text);
                setRequests(data.data);
            } catch (error) {
                console.error("Error fetching requests:", error);
            }
        };

        fetchRequests();
    }, []);

    return (
        <div className="container mt-5" style={{ backgroundColor: "#D9ED92", padding: "20px", borderRadius: "12px" }}>
            <h2 className="text-center" style={{ color: "#184E77" }}>Admin Dashboard</h2>
            <div className="table-responsive">
                <table className="table table-striped" style={{ backgroundColor: "#B5E48C", borderRadius: "8px" }}>
                    <thead style={{ backgroundColor: "#52B69A", color: "white" }}>
                        <tr>
                            <th>User</th>
                            <th>Request</th>
                            <th>State</th>
                            <th>Technician</th>
                            <th>Payment Way</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {requests.length > 0 ? (
                            requests.map((request) => (
                                <tr key={request.id} style={{ backgroundColor: "#99D98C" }}>
                                    <td>{request.name ? request.name : "Unknown"}</td>
                                    <td>{request.request}</td>
                                    <td>{request.state}</td>
                                    <td>{request.technician}</td>
                                    <td>{request.payment_way}</td>
                                    <td>
                                        <button 
                                            onClick={() => navigate(`/admin-info/${request.id}`)}
                                            className="btn"
                                            style={{ backgroundColor: "#1A759F", color: "white", borderRadius: "8px" }}
                                        >
                                            Info
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="text-center text-muted">No requests found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
