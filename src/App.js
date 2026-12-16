// client/src/App.js
import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Home from "./pages/home";
import Resume from "./pages/resume";
import Certificate from "./pages/certificate";
import Project from "./pages/project";
import PersonalLogin from "./pages/PersonalLogin";
import PersonalDetail from "./pages/PersonalDetail";

// ScrollToTop component ensures navigation resets window scroll
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="App min-h-screen bg-[#F4F2EE] text-[#191919] font-interTight">
        <Routes>
          {/* Redirect root (/) to home */}
          <Route path="/" element={<Navigate to="/home" replace />} />

          {/* Pages */}
          <Route path="/home" element={<Home />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/certificates" element={<Certificate />} />
          <Route path="/projects" element={<Project />} />
          <Route path="/personal-login" element={<PersonalLogin />} />
          <Route path="/personal-detail" element={<PersonalDetail />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
