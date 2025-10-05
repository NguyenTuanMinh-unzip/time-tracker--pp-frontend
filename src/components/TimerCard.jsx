import { useState, useEffect } from "react";
import { Play, Pause, Trash2, CheckCircle, Edit2, Save, X } from "lucide-react";

export default function TimerCard({ timer, onUpdate, onDelete }) {
    const [currentDuration, setCurrentDuration] = useState(timer.currentDuration || timer.duration);
    const [isEditing, setIsEditing] = useState(false);
    const [editedName, setEditedName] = useState(timer.name);

    useEffect(() => {
        let interval;
        if (timer.status === "running") {
            interval = setInterval(() => {
                setCurrentDuration((prev) => prev + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [timer.status]);

    useEffect(() => {
        setCurrentDuration(timer.currentDuration || timer.duration);
    }, [timer.currentDuration, timer.duration]);

    const formatTime = (seconds) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
    };

    const handleToggleTimer = () => {
        if (timer.status === "running") {
            onUpdate(timer._id, { status: "paused" });
        } else if (timer.status === "paused") {
            onUpdate(timer._id, { status: "running" });
        }
    };

    const handleComplete = () => {
        onUpdate(timer._id, { status: "completed" });
    };

    const handleSaveName = () => {
        if (editedName.trim()) {
            onUpdate(timer._id, { name: editedName.trim() });
            setIsEditing(false);
        }
    };

    const handleCancelEdit = () => {
        setEditedName(timer.name);
        setIsEditing(false);
    };

    const statusColor = {
        running: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
        paused: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
        completed: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    };

    const statusText = {
        running: "Đang chạy",
        paused: "Tạm dừng",
        completed: "Hoàn thành",
    };

    return (
        <div className="timer-card p-6 space-y-4">
            {/* Header */}
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    {isEditing ? (
                        <div className="flex items-center space-x-2">
                            <input
                                type="text"
                                value={editedName}
                                onChange={(e) => setEditedName(e.target.value)}
                                className="flex-1 px-3 py-1 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-slate-700 dark:text-white"
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") handleSaveName();
                                    if (e.key === "Escape") handleCancelEdit();
                                }}
                                autoFocus
                            />
                            <button onClick={handleSaveName} className="p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors">
                                <Save className="w-4 h-4" />
                            </button>
                            <button onClick={handleCancelEdit} className="p-2 text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center space-x-2">
                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{timer.name}</h3>
                            <button onClick={() => setIsEditing(true)} className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                                <Edit2 className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                    <span className={`inline-block mt-2 px-3 py-1 text-xs font-medium rounded-full ${statusColor[timer.status]}`}>{statusText[timer.status]}</span>
                </div>
            </div>

            {/* Timer Display */}
            <div className="text-center py-6">
                <div className={`text-5xl font-bold font-mono ${timer.status === "running" ? "text-primary-600 animate-pulse-slow" : "text-slate-900 dark:text-white"}`}>
                    {formatTime(currentDuration)}
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Bắt đầu: {new Date(timer.createdAt).toLocaleString("vi-VN")}</p>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center space-x-3">
                {timer.status !== "completed" && (
                    <>
                        <button
                            onClick={handleToggleTimer}
                            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                                timer.status === "running" ? "bg-yellow-500 hover:bg-yellow-600 text-white" : "bg-primary-600 hover:bg-primary-700 text-white"
                            }`}>
                            {timer.status === "running" ? (
                                <>
                                    <Pause className="w-5 h-5" />
                                    <span>Tạm dừng</span>
                                </>
                            ) : (
                                <>
                                    <Play className="w-5 h-5" />
                                    <span>Bắt đầu</span>
                                </>
                            )}
                        </button>

                        <button
                            onClick={handleComplete}
                            className="p-3 bg-green-100 hover:bg-green-200 dark:bg-green-900/30 dark:hover:bg-green-900/50 text-green-700 dark:text-green-400 rounded-lg transition-colors"
                            title="Đánh dấu hoàn thành">
                            <CheckCircle className="w-5 h-5" />
                        </button>
                    </>
                )}

                <button
                    onClick={() => onDelete(timer._id)}
                    className="p-3 bg-red-100 hover:bg-red-200 dark:bg-red-900/30 dark:hover:bg-red-900/50 text-red-700 dark:text-red-400 rounded-lg transition-colors"
                    title="Xóa timer">
                    <Trash2 className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
