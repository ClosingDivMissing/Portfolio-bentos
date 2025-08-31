import React from "react";
import "./Service.css";
import { FaPenFancy } from "react-icons/fa";
import Projects from "../../Components/Projects/Projects";
import Footer from "../../Components/Footer/Footer";
import { FaCanadianMapleLeaf } from "react-icons/fa";
import { GiNotebook } from "react-icons/gi";

const Service = () => {
  const pricingCard = [
    {
      title: "پایه گزار",
      desc: "آیا طراحی آماده برای ساخت دارید؟ یا بودجه کم؟",
      pricing: "100",
      features: [
        "نیاز به وایرفریم شما داریم",
        "طراحی با فیگما، فریمر",
        "طراحی محصول",
        " بازاریابی دیجیتال",
        " پشتیبانی اختصاصی",
        " پشتیبانی اختصاصی",
      ],
    },
    {
      title: "استاندارد",
      desc: "آیا طراحی آماده برای ساخت دارید؟ یا بودجه کم؟",
      pricing: "150",
      features: [
        "نیاز به وایرفریم شما داریم",
        "طراحی با فیگما، فریمر",
        "طراحی محصول",
        " بازاریابی دیجیتال",
        " پشتیبانی اختصاصی",
        " پشتیبانی اختصاصی",
      ],
    },
    {
      title: "حرفه ای",
      desc: "آیا طراحی آماده برای ساخت دارید؟ یا بودجه کم؟",
      pricing: "200",
      features: [
        "نیاز به وایرفریم شما داریم",
        "طراحی با فیگما، فریمر",
        "طراحی محصول",
        " بازاریابی دیجیتال",
        " پشتیبانی اختصاصی",
        " پشتیبانی اختصاصی",
      ],
    },
  ];
  const serviceCard = [
    {
      ttile: "طراحی هویت برند",
      img: <FaPenFancy />,
      desc: 'بنتوس" بلوک‌ها و کیت‌های مورد نیاز شما را فراهم می‌کند تا بتوانید در عرض چند دقیقه یک وب‌سایت واقعی ایجاد کنید',
    },
    {
      ttile: "طراحی وبسایت  ",
      img: <GiNotebook />,
      desc: 'بنتوس" بلوک‌ها و کیت‌های مورد نیاز شما را فراهم می‌کند تا بتوانید در عرض چند دقیقه یک وب‌سایت واقعی ایجاد کنید',
    },
    {
      ttile: "طراحی هویت برند",
      img: <FaCanadianMapleLeaf />,
      desc: 'بنتوس" بلوک‌ها و کیت‌های مورد نیاز شما را فراهم می‌کند تا بتوانید در عرض چند دقیقه یک وب‌سایت واقعی ایجاد کنید',
    },
  ];
  const renderFeatures = () => {
    return (
      <ul>
        {pricingCard.features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
    );
  };
  return (
    <div id="service">
      <div className="services">
        <div className="title">
          <h5>سرویس</h5>
          <h1>خدمات باکیفیت</h1>
        </div>
        <div className="card-container">
          {serviceCard.map((i) => (
            <div className="service-card">
              <div className="card-img"> {i.img}</div>
              <h2>{i.ttile}</h2>
              <p>{i.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="pricing">
        <div className="title">
          <h5>تعرفه ها</h5>
          <h1> طرح قیمت‌گذاری </h1>
        </div>
        <div className="pricing-card__container">
          {pricingCard.map((i, index) => (
            <div className="pricing-card">
              <div className="upper-card">
                <h4>{i.title}</h4>
                <p> {i.desc}</p>
                <h2> {i.pricing} </h2>
              </div>
              <div className="lower-card">
                {pricingCard[index].features.map((i) => (
                  <li> {i}</li>
                ))}
                <button>سفارش بده</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Service;
