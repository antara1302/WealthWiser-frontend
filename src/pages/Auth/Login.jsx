import React, { useState, useContext } from "react";
import AuthLayout from "../../components/layouts/AuthLayout";
import Input from "../../components/Inputs/Input";
import { Link, useNavigate } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";
import { validateEmail } from "../../utils/helper";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { UserContext } from "../../context/UserContext";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);

    const { updateUser } = useContext(UserContext);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!email) {
            setError("Email cannot be empty.");
            return;
        }
        if (!validateEmail(email)) {
            setError("Invalid email format.");
            return;
        }
        if (!password) {
            setError("Password cannot be empty.");
            return;
        }
        setError("");
        // login API call here:
        try {
            const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
                email,
                password
            });
            const { token, user } = response.data;
            if (token) {
                localStorage.setItem("token", token);
                localStorage.setItem("user", JSON.stringify(user)); // ✅ Save user too

                updateUser(user);
                navigate("/dashboard");
            }
        } catch (err) {
            if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message);
            } else {
                setError("Something went wrong. Please try again.");
            }
        }
    }

    return (
        <AuthLayout>
            <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md mx-auto">
                {/* Tabs */}
                <div className="flex justify-between mb-6 border-b">
                    <button className="pb-2 border-b-2 border-blue-600 text-blue-600 font-semibold">
                        Sign In
                    </button>

                    <Link className="pb-2 text-gray-500 hover:text-blue-600 transition" to="/signup">
                        Get Started
                    </Link>
                </div>

                {/* Heading */}
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                    Welcome Back 👋
                </h2>
                <p className="text-gray-500 text-sm mb-8">
                    Sign in to your account to continue
                </p>

                {/* Form */}
                <form onSubmit={handleLogin} className="flex flex-col gap-5">
                    <Input
                        label="Email Address"
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={({ target }) => { setEmail(target.value) }}
                    />
                    <Input
                        label="Password"
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={({ target }) => { setPassword(target.value) }}
                    />
                    {error && <p className="text-red-500 text-sm">{error}</p>}
                    <button
                        type="submit"
                        className="flex items-center justify-center gap-2 bg-blue-600 text-white py-2.5 rounded-lg font-medium shadow-md hover:bg-blue-700 transition"
                    >
                        Sign In
                        <LuArrowRight />
                    </button>
                </form>
            </div>
        </AuthLayout>
    );
};

export default Login;