import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";

export default function HelpForm() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        address: "",
        description: "",
        payment_way: "",
        request: "",
        indv_or_company: "", // ✅ Correct key
        // Added dropdown selection (Individual/Company)
    });

    // Handle input changes
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Function to get CSRF token (if needed)
    const getCSRFToken = () => {
        const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/);
        return match ? decodeURIComponent(match[1]) : "";
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("Submitting Data:", formData);

        try {
            const token = sessionStorage.getItem("token"); // Get stored auth token

            const response = await axios.post(
                "http://127.0.0.1:8000/api/helpform", // ✅ Change to correct endpoint
                formData, // ✅ Send formData in body
                {
                    headers: {
                        "Authorization": `Bearer ${token}`, // ✅ Include token
                        "Content-Type": "application/json",
                        "X-XSRF-TOKEN": getCSRFToken(), // ✅ Add CSRF token if needed
                    },
                    withCredentials: true,
                }
            );

            console.log("Server Response:", response.data);
            alert("Request submitted successfully!"); // ✅ Show success message

        } catch (error) {
            console.error("Error submitting request:", error);
            alert(error.response?.data?.message || "Failed to submit request."); // ✅ Handle errors properly
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center vh-100" style={{ backgroundColor: "#e2f4a7" }}>
            <div className="p-4 rounded-3" style={{ backgroundColor: "#289aa8", width: "60%" }}>
                <form onSubmit={handleSubmit}>
                    <div className="d-flex justify-content-between">
                        <div>
                            <label className="text-white d-block">Name</label>
                            <input type="text" name="name" className="form-control rounded-pill" onChange={handleChange} required />
                        </div>
                        <div>
                            <label className="text-white d-block">Phone</label>
                            <input type="text" name="phone" className="form-control rounded-pill" onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="d-flex justify-content-between mt-2">
                        <div>
                            <label className="text-white d-block">Email</label>
                            <input type="email" name="email" className="form-control rounded-pill" onChange={handleChange} required />
                        </div>
                        <div>
                            <label className="text-white d-block">Address</label>
                            <input type="text" name="address" className="form-control rounded-pill" onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="mt-3">
                        <label className="text-white d-block">User Type</label>
                        <select name="indv_or_company" className="form-control rounded-pill" onChange={handleChange} required>
                            <option value="">Select User Type</option>
                            <option value="Individual">Individual</option>
                            <option value="Company">Company</option>
                        </select>

                    </div>

                    <div className="mt-3">
                        <label className="text-white d-block">Problem Description</label>
                        <textarea name="description" className="form-control rounded-3" rows="4" onChange={handleChange} required></textarea>
                    </div>

                    <div className="mt-3">
                        <label className="text-white d-block">Payment Way</label>
                        <select name="payment_way" className="form-control rounded-pill" onChange={handleChange} required>
                            <option value="">Select Payment Method</option>
                            <option value="Credit Card">Credit Card</option>
                            <option value="PayPal">PayPal</option>
                            <option value="Bank Transfer">Bank Transfer</option>
                        </select>
                    </div>

                    <div className="mt-3">
                        <label className="text-white d-block">Request</label>
                        <input type="text" name="request" className="form-control rounded-pill" onChange={handleChange} required />
                    </div>

                    <div className="mt-4 text-center">
                        <button type="submit" className="btn text-white px-4 py-2 rounded-pill" style={{ backgroundColor: "#0277bd" }}>
                            Ask for Help
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
