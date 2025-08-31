import React, { useEffect, useState } from "react";
import "./Navbar.css";

import siteLogo from "../../Images/logo.png";
import { GiHamburgerMenu } from "react-icons/gi";
import { LiaHandshakeSolid } from "react-icons/lia";
import { FaGear } from "react-icons/fa6";
import { LuAxis3D } from "react-icons/lu";
const Navbar = ({
  themeSelect,
  setShowSidebar,
  activePage,
  setActivePage,
  setAppTheme,
  appTheme,
}) => {
  const [isSticky, setIsSticky] = useState(false);

  const navbarItems = [
    {
      id: 1,
      title: "خانه",
      setActive: "home",
    },
    {
      id: 2,
      title: "درباره ",
      setActive: "about",
    },
    {
      id: 3,
      title: "سرویس",
      setActive: "service",
    },
    {
      id: 4,
      title: "پروژه",
      setActive: "work",
    },
    {
      id: 5,
      title: "تماس",
      setActive: "contact",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 1) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div id="navbar" className={isSticky ? "sticky" : ""}>
      <div className="navbar-left__side">
        <button>
          استخدام <LiaHandshakeSolid />
        </button>
        <div className="theme-container">
          <FaGear size={20} />
          <div className="theme-changer">
            {themeSelect.map((i, index) => {
              return (
                <li
                  className={i.color == appTheme ? "activeColor" : ""}
                  onClick={() => setAppTheme(`${i.color}`)}
                  style={{ background: `${i.color}` }}
                ></li>
              );
            })}
          </div>
        </div>
      </div>

      <ul className="nav-items">
        {navbarItems.map((i, index) => (
          <li
            className={activePage == i.setActive ? "active-page" : ""}
            onClick={() => setActivePage(i.setActive)}
            key={i.id}
          >
            {i.title}
          </li>
        ))}
      </ul>
      <img src={siteLogo} alt="" className="logo" />
      <div className="hamburger-menu">
        <GiHamburgerMenu onClick={() => setShowSidebar(true)} />
      </div>
    </div>
  );
};

export default Navbar;
