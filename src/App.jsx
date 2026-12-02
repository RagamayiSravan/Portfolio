import React, { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import PrintResumeView from "./components/PrintResumeView";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import { applyTheme, getInitialTheme } from "./utils/theme";
import { resumeData } from "./data/resumeData";

function AppShell() {
  const [theme, setTheme] = useState(getInitialTheme);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    document.title = isHomePage
      ? resumeData.seo.browserTitle
      : `Page Not Found | ${resumeData.personal.name}`;
  }, [isHomePage]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar theme={theme} onToggleTheme={toggleTheme} isHomePage={isHomePage} />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
      <BackToTop />
      <PrintResumeView />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
