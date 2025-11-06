// components/Inputs/Input.jsx
import { useState } from "react";
import { LuEye, LuEyeOff, LuMail, LuLock } from "react-icons/lu";

const Input = ({ label, type = "text", name, placeholder, value, onChange }) => {
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";
    const isEmail = type === "email";

    return (
        <div className="flex flex-col gap-1">
            {label && (
                <label
                    htmlFor={name}
                    className="text-sm font-medium text-gray-700 mb-1"
                >
                    {label}
                </label>
            )}

            <div className="relative flex items-center">
                {/* Icon (Email / Password) */}
                <span className="absolute left-3 text-gray-400 text-lg">
                    {isEmail ? <LuMail /> : isPassword ? <LuLock /> : null}
                </span>

                {/* Input Field */}
                <input
                    id={name}
                    name={name}
                    type={isPassword && showPassword ? "text" : type}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800 placeholder-gray-400 outline-none transition"
                />

                {/* Eye Toggle (Password Only) */}
                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 text-gray-500 hover:text-gray-700"
                    >
                        {showPassword ? <LuEyeOff /> : <LuEye />}
                    </button>
                )}
            </div>
        </div>
    );
};

export default Input;
