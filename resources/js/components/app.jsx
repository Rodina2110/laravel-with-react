import React from "react";
import Navbar from "./navbar";
import Home from "./home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./register";
import Login from "./login"; // ✅ Import the Login component
import Dashboard from "./dashboard";
import HelpForm from "./request";
import { useParams } from "react-router-dom"; // Import the useParams hook
import Info from "./info";
import AdminDashboard from "./admin-dashboard";
import AdminInfo from "./admin-info";

export default function App() {
    const { user_id } = useParams(); 
console.log("User ID from URL:", user_id);

    return (
        <>
            <Navbar />
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/dashboard/:user_id" element={<Dashboard/>}/>
                    <Route path="/admin-dashboard" element={<AdminDashboard/>}/>
                    <Route path="/helpform" element={<HelpForm/>}/>
                    <Route path="/info/:requestId" element={<Info/>}/>
                    <Route path="/admin-info/:requestId" element={<AdminInfo/>}/>
                </Routes>
            </BrowserRouter>
        </>
    );
}
