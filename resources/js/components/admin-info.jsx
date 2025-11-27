import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function AdminInfo() {
    const { requestId } = useParams();
    const [request, setRequest] = useState(null);
    const [state, setState] = useState("");
    const [description, setDescription] = useState("");
    const [amount, setAmount] = useState("");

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
            <div className="d-flex flex-column align-items-center p-4" style={{ backgroundColor: "#99D98C", borderRadius: "16px", width: "50%" }}>

                <h2 className="fw-bold text-dark">State:</h2>
                <div className="d-flex flex-column align-items-start p-3" style={{ backgroundColor: "#76C893", borderRadius: "16px", width: "100%" }}>
                    <label className="d-flex align-items-center text-light">
                        <input type="radio" name="status" value="pending" checked={state === "pending"} onChange={() => setState("pending")} className="me-2" />
                        Pending
                    </label>
                    <label className="d-flex align-items-center text-light">
                        <input type="radio" name="status" value="cancelled" checked={state === "cancelled"} onChange={() => setState("cancelled")} className="me-2" />
                        Cancelled
                    </label>
                    <label className="d-flex align-items-center text-light">
                        <input type="radio" name="status" value="completed" checked={state === "completed"} onChange={() => setState("completed")} className="me-2" />
                        Completed
                    </label>
                </div>

                <h2 className="fw-bold text-dark mt-4">Amount:</h2>
                <input
                    type="text"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="form-control text-center fw-bold"
                    style={{ backgroundColor: "#52B69A", color: "#fff", border: "none", borderRadius: "10px" }}
                />

                <h2 className="fw-bold text-dark mt-4">Description:</h2>
                <textarea
                    className="form-control p-3"
                    style={{ backgroundColor: "#34A0A4", color: "#fff", borderRadius: "16px", width: "100%" }}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                ></textarea>

                <button
                    className="btn mt-3 fw-bold"
                    style={{ backgroundColor: "#1A759F", color: "white", borderRadius: "12px", padding: "10px 20px" }}
                    onClick={handleUpdate}
                >
                    Update Request
                </button>
            </div>
        </div>
    );
}
