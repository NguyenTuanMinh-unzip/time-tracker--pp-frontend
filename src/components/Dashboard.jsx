import { useState, useEffect } from "react";
import { Clock, TrendingUp, Play, CheckCircle, BarChart3 } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { timerAPI } from "../utils/api";

export default function Dashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await timerAPI.getStats();
            setStats(response.data);
        } catch (error) {
            console.error("Error fetching stats:", error);
        } finally {
            setLoading(false);
        }
    };

    const formatDuration = (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        return `${hours}h ${minutes}m`;
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                <BarChart3 className="w-6 h-6" />
                <span>Thống kê tổng quan</span>
            </h2>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-slate-600 dark:text-slate-400">Tổng thời gian</span>
                        <Clock className="w-5 h-5 text-primary-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats ? formatDuration(stats.totalDuration) : "0h 0m"}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Tất cả timer</p>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-slate-600 dark:text-slate-400">Hôm nay</span>
                        <TrendingUp className="w-5 h-5 text-green-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats ? formatDuration(stats.todayDuration) : "0h 0m"}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Thời gian làm việc</p>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-slate-600 dark:text-slate-400">Đang chạy</span>
                        <Play className="w-5 h-5 text-blue-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats?.activeTimers || 0}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Timer hoạt động</p>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-slate-600 dark:text-slate-400">Hoàn thành</span>
                        <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats?.completedTimers || 0}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Công việc xong</p>
                </div>
            </div>

            {/* Chart */}
            {stats && stats.chartData && stats.chartData.length > 0 && (
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Xu hướng 7 ngày qua</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={stats.chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.1} />
                            <XAxis
                                dataKey="date"
                                stroke="#64748b"
                                tickFormatter={(value) => {
                                    const date = new Date(value);
                                    return `${date.getDate()}/${date.getMonth() + 1}`;
                                }}
                            />
                            <YAxis stroke="#64748b" label={{ value: "Phút", angle: -90, position: "insideLeft" }} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "#1e293b",
                                    border: "none",
                                    borderRadius: "8px",
                                    color: "#fff",
                                }}
                                labelFormatter={(value) => {
                                    const date = new Date(value);
                                    return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
                                }}
                                formatter={(value) => [`${value} phút`, "Thời gian"]}
                            />
                            <Line type="monotone" dataKey="duration" stroke="#0ea5e9" strokeWidth={3} dot={{ fill: "#0ea5e9", r: 4 }} activeDot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    );
}
