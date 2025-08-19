import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Skills from "./pages/Skills";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import AnimatedBackground from "./components/AnimatedBackground"; // 👈 import here

export default function App(){
  const userLoggedIn = true; // branche Firebase plus tard

  return (
    <AppProvider>
      <BrowserRouter>
        {/* Background Layers */}
        <div className="bg-stars"></div>
        <div className="bg-animated"></div>

        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={userLoggedIn ? <Dashboard /> : <Navigate to="/login" replace />} />
          <Route path="/tasks" element={userLoggedIn ? <Tasks /> : <Navigate to="/login" replace />} />
          <Route path="/skills" element={userLoggedIn ? <Skills /> : <Navigate to="/login" replace />} />
          <Route path="/profile" element={userLoggedIn ? <Profile /> : <Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
