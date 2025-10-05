import { useState } from "react";
import { X, Plus } from "lucide-react";

export default function AddTimerModal({ isOpen, onClose, onAdd }) {
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name.trim()) return;

        setLoading(true);
        await onAdd(name.trim());
        setLoading(false);
        setName("");
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-md w-full p-6 relative">
                <button onClick={onClose} className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                    <X className="w-5 h-5" />
                </button>

                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Tạo Timer Mới</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Tên công việc</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-field" placeholder="Ví dụ: Chép chính tả, Nghe file 3..." autoFocus required />
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Nhập tên mô tả công việc bạn muốn theo dõi</p>
                    </div>

                    <div className="flex space-x-3 pt-4">
                        <button type="button" onClick={onClose} className="flex-1 btn-secondary py-3">
                            Hủy
                        </button>
                        <button type="submit" disabled={loading || !name.trim()} className="flex-1 btn-primary py-3 flex items-center justify-center space-x-2">
                            <Plus className="w-5 h-5" />
                            <span>{loading ? "Đang tạo..." : "Tạo Timer"}</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
