import React from "react";
import "./Home.css";
import Profile from "../../Components/Profile/Profile";
import Navbar from "../../Components/Navbar/Navbar";
import Projects from "../../Components/Projects/Projects";
import Footer from "../../Components/Footer/Footer";
import { FaDownload } from "react-icons/fa6";
import { BsDownload } from "react-icons/bs";
import brand1 from "../../Images/Brands/brand1.png";
import brand2 from "../../Images/Brands/brand2.png";
import Slider from "react-slick";
import brand3 from "../../Images/Brands/brand3.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import brand4 from "../../Images/Brands/brand4.png";
import Marquee from "react-fast-marquee";
import brand5 from "../../Images/Brands/brand5.png";
const Home = ({ themeSelect, themeIndex }) => {
  const brands = [brand1, brand2, brand3, brand4, brand5];
  const num = [0, 2, 4, 6, 8];

  return (
    <div id="home">
      <div className="landing-page">
        <Profile themeIndex={themeIndex} themeSelect={themeSelect} />
        <div className="about-me__section">
          <p>سلام همگی</p>
          <h2>
            من بنتوس والکر هستم، یک طراح محصول که طراحی کاربر محور را با دقت
            کامل پیکسل ایجاد می کند.
          </h2>
          <h4>
            <div className="circus"></div> اماده برای فری لنسری
          </h4>
          <div className="cv-button">
            {" "}
            <button>
              دانلود رزومه <BsDownload size={18} />
            </button>
          </div>
        </div>
        <div className="companys">
          <h1>کمپانی هایی که کار کردم</h1>
          <div className="brand-container">
            {brands.map((i, index) => (
              <img
                style={{ animationDelay: `${num[index]}s` }}
                src={i}
                alt=""
              />
            ))}
          </div>
        </div>
      </div>
      <Projects />
      <Footer />
    </div>
  );
};

export default Home;
