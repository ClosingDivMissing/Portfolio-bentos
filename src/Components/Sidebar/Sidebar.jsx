import React, { useState } from "react";
import "./Sidebar.css";
import { LuAxis3D } from "react-icons/lu";
const Sidebar = ({
  activePage,
  setActivePage,
  showSidebar,
  setShowSidebar,
}) => {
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
  const handleItemClick = (active) => {
    setActivePage(active);
    setShowSidebar(false);
  };
  return (
    <div
      style={showSidebar ? { display: "block" } : { display: "none" }}
      className="sidebar-container"
    >
      <div className="cover-page"></div>
      <div id="sidebar">
        <ul className="nav-items">
          <div className="exit-btn">
            <LuAxis3D size={30} onClick={() => setShowSidebar(false)} />
          </div>
          {navbarItems.map((i, index) => (
            <li
              className={activePage == i.setActive ? "active-page" : ""}
              onClick={() => handleItemClick(i.setActive)}
              key={i.id}
            >
              {i.title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
