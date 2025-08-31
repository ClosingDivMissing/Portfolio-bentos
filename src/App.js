import React, { useEffect, useState } from "react";
import Home from "./Pages/Home/Home";
import "./App.css";
import Navbar from "./Components/Navbar/Navbar";
import About from "./Pages/About/About";
import Work from "./Pages/Work/Work";
import Service from "./Pages/Service/Service";
import Contact from "./Pages/Contact/Contact";
import Footer from "./Components/Footer/Footer";
import Sidebar from "./Components/Sidebar/Sidebar";
import { motion, AnimatePresence } from "framer-motion";
const App = () => {
  const [showSidebar, setShowSidebar] = useState(false);
  const [activePage, setActivePage] = useState("home");
  const [isMobile, setIsMobile] = useState(false);
  const [appTheme, setAppTheme] = useState("#62c37a");

  const themeSelect = [
    {
      id: 1,
      color: "#766cfb",
      hue: 240,
    },

    {
      id: 2,
      color: "#e34263",
      hue: 325,
    },
    {
      id: 3,
      color: "#1c91ae",
      hue: 180,
    },
    {
      id: 4,
      color: "#62c37a",

      hue: 141,
    },
    {
      id: 5,
      color: "#eb5d3a",
      hue: 0,
    },
  ];
  /*6226ff ,e34263,eb394f ,1c91ae,62c37a ,eb5d3a*/
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width:918px)");
    setIsMobile(mediaQuery.matches);

    const handleResize = () => {
      setIsMobile(mediaQuery.matches);
    };
    mediaQuery.addEventListener("change", handleResize);
    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--primary-color", `${appTheme}`);
  }, [appTheme]);

  const variants = {
    enter: {
      y: 200,
      opacity: 1,
      transition: { duration: 0.1, type: "spring" },
    },
    center: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.2, type: "spring" },
    },
    exit: {
      y: -200,
      opacity: 0,
      transition: {
        duration: 0.2,
        type: "spring",
        ease: "easeInOut",
      },
    },
  };
  const themeIndex = themeSelect.filter((i) => i.color == appTheme);

  return (
    <div id="app">
      <div className="container">
        {!isMobile ? (
          <Navbar
            themeSelect={themeSelect}
            setAppTheme={setAppTheme}
            activePage={activePage}
            setActivePage={setActivePage}
            appTheme={appTheme}
          />
        ) : (
          <>
            <Navbar
              appTheme={appTheme}
              themeSelect={themeSelect}
              setAppTheme={setAppTheme}
              setShowSidebar={setShowSidebar}
              activePage={activePage}
              setActivePage={setActivePage}
            />
            <Sidebar
              setShowSidebar={setShowSidebar}
              showSidebar={showSidebar}
              activePage={activePage}
              setActivePage={setActivePage}
            />
          </>
        )}
        <AnimatePresence mode="wait">
          {activePage === "home" && (
            <motion.div
              key="div1"
              className="section"
              initial="enter"
              animate="center"
              exit="exit"
              variants={variants}
            >
              <Home themeIndex={themeIndex} />
            </motion.div>
          )}
          {activePage === "about" && (
            <motion.div
              key="div2"
              className="section"
              initial="enter"
              animate="center"
              exit="exit"
              variants={variants}
            >
              <About themeIndex={themeIndex} />
            </motion.div>
          )}
          {activePage === "service" && (
            <motion.div
              key="div3"
              className="section"
              initial="enter"
              animate="center"
              exit="exit"
              variants={variants}
            >
              <Service />
            </motion.div>
          )}
          {activePage === "work" && (
            <motion.div
              key="div4"
              className="section"
              initial="enter"
              animate="center"
              exit="exit"
              variants={variants}
            >
              <Work />
            </motion.div>
          )}
          {activePage === "contact" && (
            <motion.div
              key="div5"
              className="section"
              initial="enter"
              animate="center"
              exit="exit"
              variants={variants}
            >
              <Contact />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default App;
