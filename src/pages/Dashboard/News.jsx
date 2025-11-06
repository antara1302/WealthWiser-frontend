import DashboardLayout from "../../components/layouts/DashboardLayout";
import { useEffect, useState } from "react";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { motion } from "framer-motion"; // optional for smooth animations

function News() {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const response = await axiosInstance.get(API_PATHS.NEWS.FINANCE_NEWS);
                setNews(response.data);
            } catch (error) {
                console.error("Error fetching finance news:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchNews();
    }, []);

    if (loading)
        return (
            <DashboardLayout activeMenu="News">
                <div className="flex justify-center items-center h-64">
                    <p className="text-gray-500 text-lg animate-pulse">
                        Loading finance news...
                    </p>
                </div>
            </DashboardLayout>
        );

    return (
        <DashboardLayout activeMenu="News">
            <div className="my-6 mx-auto max-w-7xl px-4">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    📈 Indian Finance News
                </h2>

                {news.length === 0 ? (
                    <p className="text-center text-gray-500 text-lg">
                        No news available at the moment.
                    </p>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {news.map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.2 }}
                                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all border border-gray-100 overflow-hidden"
                            >
                                {/* Card Content */}
                                <div className="p-5 flex flex-col h-full">
                                    <div className="flex-1">
                                        <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                                            {item.description || "Click below to read more."}
                                        </p>
                                    </div>

                                    <div className="mt-auto flex justify-between items-center text-sm text-gray-500 border-t pt-3">
                                        <span>{item.source}</span>
                                        <span>{new Date(item.date).toLocaleDateString()}</span>
                                    </div>

                                    <a
                                        href={item.link}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-4 inline-block text-center bg-blue-600 text-white rounded-xl py-2 font-medium hover:bg-blue-700 transition"
                                    >
                                        Read More →
                                    </a>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}

export default News;
