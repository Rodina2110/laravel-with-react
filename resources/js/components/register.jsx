import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Register() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        try {
            const response = await axios.post("http://127.0.0.1:8000/api/register", formData);
            setMessage(response.data.message);
            setFormData({ name: "", email: "", password: "", password_confirmation: "" });
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed.");
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center vh-100" style={{ backgroundColor: "#52B69A" }}>
            <div className="p-5 rounded-4 shadow-lg text-white text-center" style={{ width: "400px", backgroundColor: "#168AAD" }}>
                <h2 className="fw-bold mb-4">Register</h2>
                {message && <p className="alert alert-success">{message}</p>}
                {error && <p className="alert alert-danger">{error}</p>}

                <form onSubmit={handleSubmit}>
                    <div className="mb-3 text-start">
                        <label className="fw-bold">Name</label>
                        <input 
                            type="text" 
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="form-control rounded-pill p-2"
                            style={{ backgroundColor: "#B5E48C", color: "#000" }}
                            placeholder="Enter your name"
                            required
                        />
                    </div>

                    <div className="mb-3 text-start">
                        <label className="fw-bold">Email</label>
                        <input 
                            type="email" 
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="form-control rounded-pill p-2"
                            style={{ backgroundColor: "#B5E48C", color: "#000" }}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="mb-3 text-start">
                        <label className="fw-bold">Password</label>
                        <input 
                            type="password"
                            name="password" 
                            value={formData.password}
                            onChange={handleChange}
                            className="form-control rounded-pill p-2"
                            style={{ backgroundColor: "#B5E48C", color: "#000" }}
                            placeholder="Enter your password"
                            required
                        />
                    </div>

                    <div className="mb-4 text-start">
                        <label className="fw-bold">Confirm Password</label>
                        <input 
                            type="password"
                            name="password_confirmation" 
                            value={formData.password_confirmation}
                            onChange={handleChange}
                            className="form-control rounded-pill p-2"
                            style={{ backgroundColor: "#B5E48C", color: "#000" }}
                            placeholder="Confirm password"
                            required
                        />
                    </div>

                    <button type="submit" className="btn w-100 py-2 rounded-pill fw-bold" style={{ backgroundColor: "#34A0A4", color: "white", transition: "all 0.3s" }}>
                        Submit
                    </button>

                    <div className="mt-3">
                        <a className="text-light" href="/login">Already have an account? Login</a>
                    </div>
                </form>
            </div>
        </div>
    );
}
