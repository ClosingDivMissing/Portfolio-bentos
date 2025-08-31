import React, { useState } from "react";
import item1 from "../../Images/ItemImages/item1.jpg";
import item2 from "../../Images/ItemImages/item2.jpg";
import item3 from "../../Images/ItemImages/item3.jpg";
import item4 from "../../Images/ItemImages/item4.jpg";
import "./Projects.css";
import { FaChevronLeft } from "react-icons/fa6";
import { FaEye } from "react-icons/fa";
const categories = [
  {
    title: "همه",
    category: "All",
  },
  {
    title: "طراحی",
    category: "Design",
  },
  {
    title: "بازی",
    category: "Game",
  },
  {
    title: "برندینگ",
    category: "Branding",
  },
  {
    title: "مارکتینگ",
    category: "Marketing",
  },
];
const items = [
  {
    title: "ساخت اپلیکیشن موبایل",
    category: "Design",
    img: item1,
  },
  {
    title: "ساخت اپلیکیشن موبایل",
    category: "Game",
    img: item2,
  },
  {
    title: " طراحی آرایش سایت ",
    category: "Design",
    img: item3,
  },
  {
    title: "ساخت اپلیکیشن موبایل",
    category: "Marketing",
    img: item4,
  },
  {
    title: "ساخت اپلیکیشن موبایل",
    category: "Design",
    img: item1,
  },
  {
    title: "هویت برند و طراحی حرکت  ",
    category: "Branding",
    img: item3,
  },
];
const Projects = () => {
  const [activeCategory, setActiveCategorie] = useState("All");
  return (
    <div id="projects">
      <div className="title">
        <h1> کارها و پروزه ها</h1>
        <p>
          برخی از پروژه های طراحی من را که با دقت و با عشق و فداکاری ساخته شده
          اند، بررسی کنید، که هر کدام نشان دهنده اشتیاق و روحیه ای است که من در
          تمام جزئیات ریخته ام.
        </p>
      </div>
      <div className="category">
        {categories.map((i) => (
          <li
            className={activeCategory == i.category ? "active" : ""}
            onClick={() => setActiveCategorie(i.category)}
          >
            {" "}
            {i.title}{" "}
          </li>
        ))}
      </div>
      <div className="card-container">
        {items
          .filter(
            (i) => i.category == activeCategory || activeCategory == "All"
          )
          .map((i) => (
            <div className="project-card">
              <div className="img-box">
                <div className="img-cover">
                  <FaEye />
                </div>
                <img src={i.img} alt="" />
              </div>
              <div className="card-content">
                <h4>{i.category}</h4>
                <h2>{i.title}</h2>
                <div className="explore-btn">
                  <FaChevronLeft />
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Projects;
