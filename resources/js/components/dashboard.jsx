import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function Dashboard() {
    const { user_id } = useParams();
    const [requests, setRequests] = useState([]);
    const navigate = useNavigate();

    // Navigate to the Help Form Page
    const goto = () => {
        navigate("/helpform");
    };

    // Navigate to the Info Page with Request ID
    const gotoinfo = (requestId) => {
        navigate(`/info/${requestId}`);
    };

    useEffect(() => {
        const fetchRequests = async () => {
            try {
                const response = await fetch(`http://127.0.0.1:8000/api/requests/user/${user_id}`, {
                    headers: {
                        "Authorization": `Bearer ${localStorage.getItem("token")}`
                    }
                });
                const data = await response.json();

                if (response.ok) {
                    setRequests(data);
                } else {
                    alert(data.message || "Failed to fetch requests");
                }
            } catch (error) {
                console.error("Error fetching requests:", error);
            }
        };

        fetchRequests();
    }, [user_id]);

    return (
        <div className="d-flex justify-content-center align-items-center vh-100" style={{ backgroundColor: "#e2f4a7" }}>
            <div style={{ backgroundColor: "#b4e07e", padding: "16px", borderRadius: "16px", width: "70%" }}>
                
                {/* ✅ Header Section */}
                <div className="d-flex justify-content-between align-items-center px-3 py-2" 
                     style={{ backgroundColor: "#c4ec94", borderRadius: "16px", padding: "12px" }}>
                    
                    <button 
                        onClick={goto}
                        style={{ backgroundColor: "#68b187", color: "black", fontWeight: "bold", padding: "8px 16px", 
                                 borderRadius: "20px", border: "none", transition: "0.3s" }}
                        onMouseOver={(e) => e.target.style.backgroundColor = "#4e8d6a"}
                        onMouseOut={(e) => e.target.style.backgroundColor = "#68b187"}
                    >
                        Make a Request
                    </button>

                    <h2 className="fw-bold m-0">Dashboard</h2>

                    <button 
                        style={{ backgroundColor: "#68b187", color: "black", fontWeight: "bold", padding: "8px 16px", 
                                 borderRadius: "20px", border: "none", transition: "0.3s" }}
                        onMouseOver={(e) => e.target.style.backgroundColor = "#4e8d6a"}
                        onMouseOut={(e) => e.target.style.backgroundColor = "#68b187"}
                    >
                        Pay All Bills
                    </button>
                </div>

                {/* ✅ Table */}
                <table className="table mt-4 border-top border-dark">
                    <thead>
                        <tr>
                            <th scope="col">Request</th>
                            <th scope="col">State</th>
                            <th scope="col">Technician</th>
                            <th scope="col">Payment Way</th>
                            <th scope="col">Bill</th>
                        </tr>
                    </thead>
                    <tbody>
                        {requests.length > 0 ? (
                            requests.map((request) => (
                                <tr key={request.id}>
                                    <td className="border-top border-dark">{request.request}</td>
                                    <td className="border-top border-dark">{request.state}</td>
                                    <td className="border-top border-dark">{request.technician}</td>
                                    <td className="border-top border-dark">{request.payment_way}</td>
                                    <td className="border-top border-dark">
                                        <button 
                                            onClick={() => gotoinfo(request.id)} // Pass request ID to Info Page
                                            style={{ backgroundColor: "#68b187", color: "white", padding: "8px 16px", borderRadius: "20px", border: "none", transition: "0.3s" }}
                                            onMouseOver={(e) => e.target.style.backgroundColor = "#4e8d6a"}
                                            onMouseOut={(e) => e.target.style.backgroundColor = "#68b187"}
                                        >
                                            Info
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center">No requests found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
