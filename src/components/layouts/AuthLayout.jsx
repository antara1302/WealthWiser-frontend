import React from "react";
import CARD_2 from "../../assets/images/card2.png";
import { LuTrendingUpDown, LuWallet, LuNewspaper } from "react-icons/lu";

const AuthLayout = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen bg-gradient-to-br from-white to-blue-50">
            {/* 🌐 NAVBAR */}
            <nav className="flex items-center justify-between px-8 md:px-16 py-4 border-b border-gray-100 bg-white/70 backdrop-blur-md sticky top-0 z-30">
                <div className="flex items-center gap-2">
                    <div className="bg-blue-600 p-2 rounded-md">
                        <LuTrendingUpDown className="text-white text-xl" />
                    </div>
                    <h1 className="text-xl font-semibold text-gray-900">
                        Wealth<span className="text-blue-600">Wiser</span>
                    </h1>
                </div>

                <ul className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
                    <li className="hover:text-blue-600 cursor-pointer transition-colors">
                        Features
                    </li>
                    <li className="hover:text-blue-600 cursor-pointer transition-colors">
                        Pricing
                    </li>
                    <li className="hover:text-blue-600 cursor-pointer transition-colors">
                        About
                    </li>
                    <li className="hover:text-blue-600 cursor-pointer transition-colors">
                        Contact
                    </li>
                </ul>

                <button className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-lg font-medium shadow hover:bg-blue-700 transition">
                    Get Started
                </button>
            </nav>

            {/* 🌗 MAIN CONTENT */}
            <div className="flex flex-col md:flex-row flex-1">
                {/* LEFT SIDE */}
                <div className="flex flex-col justify-center items-start w-full md:w-[55vw] px-10 lg:px-20 py-12">
                    <span className="text-sm font-medium text-blue-600">
                        Smart Financial Management
                    </span>

                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 leading-tight mt-2">
                        Take Control of Your <br />
                        <span className="text-blue-600">Financial Future</span>
                    </h2>

                    <p className="text-gray-600 mt-4 max-w-md text-base leading-relaxed">
                        Track expenses, manage budgets, and achieve your financial goals
                        with our intuitive and powerful finance management platform.
                    </p>

                    <div className="mt-10 relative">
                        <img
                            src={CARD_2}
                            alt="Finance Dashboard Preview"
                            className="w-[90%] md:w-[80%]"
                        />
                        <div className="absolute -top-6  w-20 h-20 bg-blue-200 rounded-full blur-xl opacity-60"></div>
                        <div className="absolute -bottom-8 right-0 w-24 h-24 bg-fuchsia-300 rounded-full blur-2xl opacity-50"></div>
                    </div>

                    <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-3xl">
                        <StatsInfoCard
                            icon={<LuTrendingUpDown />}
                            label="Expense Tracking"
                            value="Monitor spending & insights"
                            color="bg-blue-600"
                        />
                        <StatsInfoCard
                            icon={<LuWallet />}
                            label="Income Management"
                            value="Track multiple sources"
                            color="bg-green-500"
                        />
                        <StatsInfoCard
                            icon={<LuNewspaper />}
                            label="Financial News"
                            value="Stay updated daily"
                            color="bg-purple-500"
                        />
                    </div>
                </div>

                {/* RIGHT SIDE - AUTH CHILDREN */}
                <div className="flex justify-center items-center w-full md:w-[45vw]">
                    <div className="w-full max-w-md p-6">{children}</div>
                </div>
            </div>

            {/* FOOTER */}
            <footer className="text-center text-gray-400 text-sm py-4 border-t border-gray-100">
                © {new Date().getFullYear()} FinanceFlow. All rights reserved.
            </footer>
        </div>
    );
};

export default AuthLayout;

/* ---------- STATS CARD COMPONENT ---------- */
const StatsInfoCard = ({ icon, label, value, color }) => {
    return (
        <div className="flex items-center gap-3 bg-white shadow-md hover:shadow-lg transition-shadow px-5 py-4 rounded-xl">
            <div
                className={`w-10 h-10 flex items-center justify-center rounded-lg text-white text-lg ${color}`}
            >
                {icon}
            </div>
            <div>
                <h6 className="text-sm font-semibold text-gray-700">{label}</h6>
                <p className="text-xs text-gray-500">{value}</p>
            </div>
        </div>
    );
};
