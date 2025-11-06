import React, { useState, useContext } from "react";
import AuthLayout from "../../components/layouts/AuthLayout";
import Input from "../../components/Inputs/Input";
import { Link, useNavigate } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";
import AvatarPicker from "../../components/AvatarPicker"; // your avatar component
import { validateEmail } from "../../utils/helper";
import { UserContext } from "../../context/UserContext";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";

const SignUp = () => {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [avatar, setAvatar] = useState("");
    const [error, setError] = useState("");
    const { updateUser } = useContext(UserContext);
    const navigate = useNavigate();

    const handleSignUp = async (e) => {
        e.preventDefault();

        // simple validation
        if (!fullName.trim()) {
            setError("Full name cannot be empty.");
            return;
        }
        if (!email.trim()) {
            setError("Email cannot be empty.");
            return;
        }
        if (!validateEmail(email)) {
            setError("Invalid email format.");
            return;
        }
        if (!password.trim()) {
            setError("Password cannot be empty.");
            return;
        }
        if (!avatar) {
            setError("Please select an avatar.");
            return;
        }

        setError("");

        // simulate API
        try {
            const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
                fullName,
                email,
                password,
                avatarImgUrl: avatar
            });
            const { token, user } = response.data;
            // Store token and user info in localStorage
            localStorage.setItem("token", token);
            updateUser(user);
            navigate("/dashboard");

        } catch (err) {
            if (err.response && err.response.data.message) {
                setError(err.response.data.message);
            } else {
                setError("Something went wrong. Please try again.");
            }
        }

    };
    return (
        <AuthLayout>
            <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md mx-auto">
                {/* Tabs */}
                <div className="flex justify-between mb-6 border-b">
                    <Link
                        className="pb-2 text-gray-500 hover:text-blue-600 transition"
                        to="/login"
                    >
                        Sign In
                    </Link>

                    <button className="pb-2 border-b-2 border-blue-600 text-blue-600 font-semibold">
                        Get Started
                    </button>
                </div>

                {/* Heading */}
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                    Create Your Account 🚀
                </h2>
                <p className="text-gray-500 text-sm mb-8">
                    Join FinanceFlow and start managing your money smarter.
                </p>

                {/* Form */}
                <form onSubmit={handleSignUp} className="flex flex-col gap-5">
                    {/* Avatar Upload */}
                    <AvatarPicker onSelect={(url) => setAvatar(url)} />
                    <Input
                        label="Full Name"
                        type="text"
                        name="fullName"
                        placeholder="Enter your full name"
                        value={fullName}
                        onChange={({ target }) => setFullName(target.value)}
                    />
                    <Input
                        label="Email Address"
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={({ target }) => setEmail(target.value)}
                    />
                    <Input
                        label="Password"
                        type="password"
                        name="password"
                        placeholder="Create a password"
                        value={password}
                        onChange={({ target }) => setPassword(target.value)}
                    />



                    {error && <p className="text-red-500 text-sm">{error}</p>}

                    <button
                        type="submit"
                        className="flex items-center justify-center gap-2 bg-blue-600 text-white py-2.5 rounded-lg font-medium shadow-md hover:bg-blue-700 transition"
                    >
                        Get Started
                        <LuArrowRight />
                    </button>
                </form>

                {/* Footer */}
                <p className="text-gray-500 text-sm mt-6 text-center">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-blue-600 font-medium hover:underline"
                    >
                        Sign In
                    </Link>
                </p>
            </div>
        </AuthLayout>
    );
};

export default SignUp;
