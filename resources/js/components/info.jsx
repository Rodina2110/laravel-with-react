import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Info() {
    const { requestId } = useParams();
    const [request, setRequest] = useState(null);
    const [state, setState] = useState("");
    const [description, setDescription] = useState("");
    const [amount, setAmount] = useState(""); // Read-only amount

    useEffect(() => {
        const fetchRequest = async () => {
            try {
                const response = await fetch(`http://127.0.0.1:8000/api/request/${requestId}`, {
                    headers: {
                        "Authorization": `Bearer ${localStorage.getItem("token")}`
                    }
                });
                const data = await response.json();
                if (response.ok) {
                    setRequest(data);
                    setState(data.state);
                    setDescription(data.description);
                    setAmount(data.amount);
                } else {
                    alert("Failed to fetch request details");
                }
            } catch (error) {
                console.error("Error fetching request:", error);
            }
        };

        fetchRequest();
    }, [requestId]);
    const handleUpdate = async () => {
        try {
            const response = await fetch(`http://127.0.0.1:8000/api/request/${requestId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                },
                body: JSON.stringify({ state, description, amount }), // ✅ Include amount
            });
    
            if (response.ok) {
                alert("Request updated successfully!");
            } else {
                const errorData = await response.json();
                alert(`Failed to update request: ${errorData.message || "Unknown error"}`);
            }
        } catch (error) {
            console.error("Error updating request:", error);
        }
    };

    return (
        <div className="vh-100 d-flex justify-content-center align-items-center" style={{ backgroundColor: "#D9ED92" }}>
            <div className="d-flex flex-column align-items-center p-4"
                 style={{ backgroundColor: "#B5E48C", borderRadius: "16px", width: "50%" }}>
                
                <h2 className="fw-bold" style={{ color: "#1A759F" }}>State:</h2>
                <div className="d-flex flex-column align-items-start p-3" 
                     style={{ backgroundColor: "#99D98C", borderRadius: "16px", width: "100%" }}>
                    
                    <label className="d-flex align-items-center">
                        <input type="radio" name="status" value="pending" disabled
                               checked={state === "pending"} className="me-2"/>
                        Pending
                    </label>

                    <label className="d-flex align-items-center">
                        <input type="radio" name="status" value="cancelled" disabled
                               checked={state === "cancelled"} className="me-2"/>
                        Cancelled
                    </label>

                    <label className="d-flex align-items-center">
                        <input type="radio" name="status" value="completed" disabled
                               checked={state === "completed"} className="me-2"/>
                        Completed
                    </label>
                </div>

                <h2 className="fw-bold mt-4" style={{ color: "#1A759F" }}>Amount:</h2>
                <div className="p-2 text-center fw-bold" style={{ backgroundColor: "#76C893", borderRadius: "8px", width: "100%", color: "#FFFFFF" }}>
                    {amount}
                </div>

                <h2 className="fw-bold mt-4" style={{ color: "#1A759F" }}>Description:</h2>
                <textarea
                    className="form-control p-3"
                    style={{ backgroundColor: "#99D98C", borderRadius: "16px", width: "100%" }}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                ></textarea>

                <button 
                    onClick={handleUpdate}
                    className="btn mt-3 fw-bold"
                    style={{ backgroundColor: "#168AAD", color: "#FFFFFF", borderRadius: "8px", padding: "10px 20px" }}
                >
                    Update Request
                </button>
            </div>
        </div>
    );
}
