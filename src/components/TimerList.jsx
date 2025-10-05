import { useState, useEffect } from "react";
import { Plus, LogOut, Clock } from "lucide-react";
import { timerAPI } from "../utils/api";
import { useAuth } from "../contexts/AuthContext";
import TimerCard from "./TimerCard";
import AddTimerModal from "./AddTimerModal";
import Dashboard from "./Dashboard";

export default function TimerList() {
    const [timers, setTimers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("timers");
    const { user, logout } = useAuth();

    useEffect(() => {
        fetchTimers();
    }, []);

    const fetchTimers = async () => {
        try {
            const response = await timerAPI.getAll();
            setTimers(response.data);
        } catch (error) {
            console.error("Error fetching timers:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddTimer = async (name) => {
        try {
            const response = await timerAPI.create({ name });
            setTimers([response.data, ...timers]);
        } catch (error) {
            console.error("Error creating timer:", error);
        }
    };

    const handleUpdateTimer = async (id, updates) => {
        try {
            const response = await timerAPI.update(id, updates);
            setTimers(timers.map((t) => (t._id === id ? response.data : t)));
        } catch (error) {
            console.error("Error updating timer:", error);
        }
    };

    const handleDeleteTimer = async (id) => {
        if (!confirm("Bạn có chắc muốn xóa timer này?")) return;

        try {
            await timerAPI.delete(id);
            setTimers(timers.filter((t) => t._id !== id));
        } catch (error) {
            console.error("Error deleting timer:", error);
        }
    };

    const getTotalDuration = () => {
        return timers.reduce((total, timer) => {
            const duration = timer.currentDuration || timer.duration;
            return total + duration;
        }, 0);
    };

    const formatTotalTime = (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        return `${hours}h ${minutes}m`;
    };

    return (
        <div className="min-h-screen">
            {/* Header */}
            <header className="bg-white dark:bg-slate-800 shadow-sm sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                                <Clock className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Time Tracker</h1>
                                <p className="text-sm text-slate-600 dark:text-slate-400">Xin chào, {user?.name}!</p>
                            </div>
                        </div>

                        <button onClick={logout} className="flex items-center space-x-2 px-4 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                            <LogOut className="w-5 h-5" />
                            <span className="hidden sm:inline">Đăng xuất</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Tabs */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex space-x-2">
                        <button
                            onClick={() => setActiveTab("dashboard")}
                            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                                activeTab === "dashboard" ? "bg-primary-600 text-white" : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600"
                            }`}>
                            Thống kê
                        </button>
                        <button
                            onClick={() => setActiveTab("timers")}
                            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                                activeTab === "timers" ? "bg-primary-600 text-white" : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600"
                            }`}>
                            Timers
                        </button>
                    </div>

                    {activeTab === "timers" && (
                        <button onClick={() => setIsModalOpen(true)} className="btn-primary flex items-center space-x-2">
                            <Plus className="w-5 h-5" />
                            <span className="hidden sm:inline">Tạo Timer</span>
                        </button>
                    )}
                </div>

                {/* Content */}
                {activeTab === "dashboard" ? (
                    <Dashboard />
                ) : (
                    <>
                        {/* Total Duration */}
                        {timers.length > 0 && (
                            <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl shadow-lg p-6 mb-6 text-white">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-primary-100 text-sm mb-1">Tổng thời gian</p>
                                        <p className="text-3xl font-bold">{formatTotalTime(getTotalDuration())}</p>
                                    </div>
                                    <Clock className="w-12 h-12 text-primary-200 opacity-50" />
                                </div>
                            </div>
                        )}

                        {/* Timers Grid */}
                        {loading ? (
                            <div className="flex items-center justify-center py-12">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                            </div>
                        ) : timers.length === 0 ? (
                            <div className="text-center py-12">
                                <Clock className="w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
                                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Chưa có timer nào</h3>
                                <p className="text-slate-600 dark:text-slate-400 mb-6">Tạo timer đầu tiên để bắt đầu theo dõi thời gian</p>
                                <button onClick={() => setIsModalOpen(true)} className="btn-primary inline-flex items-center space-x-2">
                                    <Plus className="w-5 h-5" />
                                    <span>Tạo Timer Đầu Tiên</span>
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {timers.map((timer) => (
                                    <TimerCard key={timer._id} timer={timer} onUpdate={handleUpdateTimer} onDelete={handleDeleteTimer} />
                                ))}
                            </div>
                        )}
                    </>
                )}
            </main>

            <AddTimerModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onAdd={handleAddTimer} />
        </div>
    );
}
