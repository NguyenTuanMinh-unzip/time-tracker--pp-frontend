import { useState } from "react";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import Login from "./components/Login";
import Register from "./components/Register";
import TimerList from "./components/TimerList";

function AppContent() {
    const [showRegister, setShowRegister] = useState(false);
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    if (!user) {
        return showRegister ? <Register onSwitchToLogin={() => setShowRegister(false)} /> : <Login onSwitchToRegister={() => setShowRegister(true)} />;
    }

    return <TimerList />;
}

function App() {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
}

export default App;
