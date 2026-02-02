import React from "react";
import { Routes, Route } from "react-router-dom";
import WelcomePage from "./pages/WelcomePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import AddConnectionPage from "./pages/AddConnectionPage.jsx";
import NewConnectionPage from "./pages/NewConnectionPage.jsx";
import TherapyPage from "./pages/TherapyPage.jsx";
import ChatPage from "./pages/ChatPage";
import SelfCarePage from "./pages/SelfCarePage";
import MindfulnessPage from "./pages/MindfulnessPage";
import TalkWithAIPage from "./pages/TalkWithAIPage";
import CBTListenerPage from "./pages/CBTListenerPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/home" element={<DashboardPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/add_con_page" element={<AddConnectionPage />} />
      <Route path="/new_con_page" element={<NewConnectionPage />} />
      <Route path="/therapy" element={<TherapyPage />} />
      <Route path="/chat/:id" element={<ChatPage />} />
      <Route path="/selfcare" element={<SelfCarePage />} />
      <Route path="/mindfulness" element={<MindfulnessPage />} />
      <Route path="/talkwithai" element={<TalkWithAIPage />} />
      <Route path="/cbt" element={<CBTListenerPage />} />
    </Routes>
  );
}

export default App;
