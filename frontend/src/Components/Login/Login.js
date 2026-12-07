import React, { useState } from "react";
import axios from "axios";

import { Link, useNavigate } from "react-router-dom";

import Logo from '../../assets/images/olx-logo.png';
import './Login.css';
import { useAuth } from "../../services/authContext.jsx";

function Login() {
    const { setUser } = useAuth();
    const navigate = useNavigate();
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = {
            email: email,
            password: password,
        };
        setLoading(true);
        setError("");
        setSuccess("");
        try {
            const response = await axios.post(
                `${process.env.REACT_APP_API_URL}/auth/login`,
                formData,
            );

            setSuccess(response.data.message);
            const { user, token } = response.data.data;
            // Store access token
            localStorage.setItem("accessToken", token);

            // Store logged-in user
            localStorage.setItem("user", JSON.stringify(user));
            setUser(user);

            navigate("/");

            setEmail("");
            setPassword("");
        } catch (err) {
            const message =
                err.response?.data?.message ||
                "Something went wrong. Please try again.";

            setError(message);
        } finally {
            setLoading(false);
        }
    };
    return (
        <div>
            <div className="loginParentDiv">
                <img width="200px" height="200px" src={Logo} alt=''></img>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="fname">Email</label>
                    <br />
                    <input
                        className="input"
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                        }}
                        type="email"
                        id="fname"
                        name="email"
                    />
                    <br />
                    <label htmlFor="lname">Password</label>
                    <br />
                    <input
                        className="input"
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value);
                        }}
                        type="password"
                        id="lname"
                        name="password"
                    />
                    <br />
                    <br />
                    {error && <p style={{ color: "red" }}>{error}</p>}
                    {success && <p style={{ color: "green" }}>{success}</p>}
                    <button>{loading ? "Loading.." : "Login"}</button>
                </form>
                <p>
                    Don't have an account? <Link to="/signup">Sign up</Link>
                </p>

            </div>
        </div>
    );
}

export default Login;