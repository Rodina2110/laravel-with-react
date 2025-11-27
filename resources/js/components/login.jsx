import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Step 1: Get CSRF Cookie
            await axios.get("http://127.0.0.1:8000/sanctum/csrf-cookie", { withCredentials: true });

            // Step 2: Send Login Request
            const response = await axios.post("http://127.0.0.1:8000/api/login",
                { email, password },
                { withCredentials: true }
            );

            console.log("Login Response:", response.data);

            if (response.status === 200) {
                const { token, user } = response.data;

                // Store token and user details in localStorage
                localStorage.setItem("token", token);
                localStorage.setItem("user_id", user.id);
                localStorage.setItem("role", user.role);

                alert("Login successful!");

                // Redirect based on user role
                if (user.role === "admin") {
                    navigate("/admin-dashboard");
                } else {
                    navigate(`/dashboard/${user.id}`);
                }
            }
        } catch (error) {
            console.error("Login Error:", error);
            alert(error.response?.data?.message || "Invalid credentials. Try again.");
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center vh-100" style={{ backgroundColor: "#359D9E" }}>
            <div className="p-5 rounded-4 shadow-lg text-white text-center" style={{ width: "450px", backgroundColor: "#168AAD" }}>
                <h2 className="fw-bold mb-4">Login</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3 text-start">
                        <label className="fw-bold text-white">Email</label>
                        <input 
                            type="email" 
                            className="form-control rounded-pill p-2"
                            style={{ backgroundColor: "#D9D9D9", color: "#000" }}
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-4 text-start">
                        <label className="fw-bold text-white">Password</label>
                        <input 
                            type="password" 
                            className="form-control rounded-pill p-2"
                            style={{ backgroundColor: "#D9D9D9", color: "#000" }}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button 
                        type="submit" 
                        className="btn w-100 py-2 rounded-pill fw-bold"
                        style={{ backgroundColor: "#1A6C94", color: "white", transition: "all 0.3s" }}
                    >
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
}
