import React from "react";
import { useNavigate } from "react-router-dom";
import "../index.css"; // import global styles

function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="full-screen-center">
      {/* App Title */}
      <h1 className="title">UMatter 💙</h1>

      {/* Motivational Quote */}
      <p className="quote">
        “You Matter - Your presence can make a difference.”
      </p>

      {/* Get Started Button */}
      <button
        className="button"
        onClick={() => navigate("/login")}
      >
        Get Started
      </button>
    </div>
  );
}

export default WelcomePage;
