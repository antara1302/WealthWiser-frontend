import DashboardLayout from "../../components/layouts/DashboardLayout";
import { useState, useContext } from "react";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { useUserAuth } from "../../hooks/useUserAuth";
import { UserContext } from "../../context/UserContext";
import toast, { Toaster } from "react-hot-toast";

function Ask() {
    useUserAuth();
    const { user } = useContext(UserContext);

    const [query, setQuery] = useState("");
    const [reply, setReply] = useState("");
    const [loading, setLoading] = useState(false);

    const handleAsk = async (e) => {
        e.preventDefault();
        if (!query.trim()) {
            toast.error("Please type a question before asking!");
            return;
        }

        if (!user?._id) {
            toast.error("Please log in again to use the AI assistant.");
            return;
        }

        setLoading(true);
        setReply("");

        try {
            const res = await axiosInstance.post(
                API_PATHS.ASK.ASK_AI,
                {
                    message: query,
                    userId: user._id,
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );
            setReply(res.data.reply);
            toast.success("AI response generated successfully!");
        } catch (error) {
            console.error("Error:", error);
            if (error.response?.data?.error?.includes("Rate limit")) {
                toast.error("You’ve reached the AI usage limit. Try again later.");
            } else {
                toast.error("Something went wrong while contacting the AI assistant.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout activeMenu="Ask AI">
            {/* Toast Notifications */}
            <Toaster position="top-right" reverseOrder={false} />

            <div className="my-8 mx-auto max-w-3xl">
                <div className="p-6 bg-white rounded-2xl shadow-md border border-gray-100 transition-all hover:shadow-lg">
                    <h2 className="text-2xl font-semibold mb-5 text-gray-800 flex items-center gap-2">
                        🤖 Ask AI <span className="text-sm font-normal text-gray-500">*T&C applied</span>
                    </h2>

                    <form
                        onSubmit={handleAsk}
                        className="flex flex-col sm:flex-row gap-3 mb-6"
                    >
                        <input
                            type="text"
                            placeholder="Ask something like: 'What's my balance this month?'"
                            className="flex-1 border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none px-4 py-2 rounded-xl text-gray-700 placeholder-gray-400 transition"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            disabled={loading}
                        />
                        <button
                            disabled={loading}
                            className={`px-6 py-2 rounded-xl text-white font-medium transition-all ${loading
                                ? "bg-blue-400 cursor-not-allowed"
                                : "bg-blue-600 hover:bg-blue-700 active:scale-95"
                                }`}
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                                    Thinking...
                                </span>
                            ) : (
                                "Ask"
                            )}
                        </button>
                    </form>

                    {reply && (
                        <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 leading-relaxed whitespace-pre-line shadow-sm transition-all">
                            <div className="flex items-start gap-2">
                                <span className="text-blue-600 text-xl">💬</span>
                                <p>{reply}</p>
                            </div>
                        </div>
                    )}

                    {!reply && !loading && (
                        <p className="text-sm text-gray-500 text-center">
                            Try asking: <span className="italic">"Should I buy a car?"</span>
                        </p>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}

export default Ask;
