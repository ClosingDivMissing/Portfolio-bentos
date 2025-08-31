import React from "react";
import "./Contact.css";
import Footer from "../../Components/Footer/Footer";
import { IoLocationOutline } from "react-icons/io5";
import { IoMailOpenOutline } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";
const Contact = () => {
  const information = [
    {
      img: <IoLocationOutline />,
      title: "شرکت ما",
      desc: "تهران روبه رویه فلافلی",
    },
    {
      img: <FaPhoneAlt />,
      title: " شماره من",
      desc: "+98 9123456789   ",
    },
    {
      img: <IoMailOpenOutline />,
      title: "  ایمیل من",
      desc: "somthing@gmai.com    ",
    },
  ];
  return (
    <div id="contact">
      <div className="contact-area">
        <div className="title">
          <p>ارتباط</p>
          <h1>با من در ارتباط باشید</h1>
        </div>
        <div className="contact-container">
          <div className="input-box">
            <div className="input-container">
              <div className="full-name">
                <p className="title"> اسم کامل</p>
                <input type="text" />
              </div>
              <div className="gmail">
                <p className="title"> جیمیل</p>
                <input type="gmail" />
              </div>
              <div className="massage">
                <p className="title"> پیام شما</p>
                <textarea name="" id=""></textarea>
              </div>
            </div>
            <button className="send-massage__btn">به من پیام بدید</button>
          </div>
          <div className="info-box">
            {information.map((i) => (
              <li className="info-item">
                <p className="item-icon">{i.img}</p>
                <h5 className="item-title">{i.title}</h5>
                <p className="item-desc">{i.desc}</p>
              </li>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
