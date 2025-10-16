import React from "react";
import Weather from "./components/weather.jsx";

const App = () => {
  return (
    <div className="app">
      {/* Background Video */}
      <video autoPlay loop muted playsInline className="bg-video">
        <source src="/clouds.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="video-overlay"></div>

      {/* Content */}
      <div className="content">
        <Weather />
      </div>
    </div>
  );
};

export default App;
