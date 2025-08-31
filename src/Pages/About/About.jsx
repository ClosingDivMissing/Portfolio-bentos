import React from "react";
import "./About.css";
import avatar from "../../Images/ProfileImage/profile.png";
import Profile from "../../Components/Profile/Profile";
import Footer from "../../Components/Footer/Footer";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import { IoBookmarksOutline } from "react-icons/io5";
import prof1 from "../../Images/ClientTestinomials/prof1.jpg";
import { Pagination, A11y, Navigation } from "swiper/modules";
import ProfilePicture from "../../Components/ProfilePicture/ProfilePicture";
const About = ({ themeIndex }) => {
  const swiper = useSwiper();
  const clientTestinomials = [
    {
      profile: prof1,
      name: "احسان ناظری",
      role: "مدریر و سعو بخش فلان",
      text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاد ",
    },
    {
      profile: prof1,
      name: "احسان ناظری",
      role: "مدریر و سعو بخش فلان",
      text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاد ",
    },
    {
      profile: prof1,
      name: "احسان ناظری",
      role: "مدریر و سعو بخش فلان",
      text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاد ",
    },
    {
      profile: prof1,
      name: "احسان ناظری",
      role: "مدریر و سعو بخش فلان",
      text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاد ",
    },
  ];
  const experienceData = [
    {
      date: "now-2021",
      title: " آموزش عالی متوسطه ",
      company: "راست چین",
    },
    {
      date: "2021-now",
      title: " لیسانس فناوری اطلاعات ",
      company: "راست چین",
    },
    {
      date: "2021-now",
      title: "طراح سایت ",
      company: "راست چین",
    },
  ];
  const educationData = [
    {
      date: "now-2021",
      title: " آموزش عالی متوسطه ",
      company: " دانشگاه آزاد",
    },
    {
      date: "2021-now",
      title: " لیسانس فناوری اطلاعات ",
      company: " دانشگاه آزاد",
    },
    {
      date: "2021-now",
      title: "طراح سایت ",
      company: " دانشگاه آزاد",
    },
  ];
  return (
    <div id="about">
      <div className="hero-section">
        <div className="about-me__section">
          <h1>من بنتوس واکر هستم، یک طراح محصول.</h1>
          <p>
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با
            استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز،
            و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای
            زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و
            متخصصان را می طلبد، تا با نرم افزارها شناخت بیشتری را برای طراحان
            رایانه ای علی الخصوص طراحان خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد
            کرد، در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه
            راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل
            حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود
            طراحی اساسا مورد استفاده قرار گیرد.
          </p>
          <button> باشید در تماس </button>
        </div>
        <div className="profile">
          <ProfilePicture themeIndex={themeIndex} />
        </div>
      </div>
      <div className="resume-section">
        <div className="experience">
          <div className="title">تجربه کاری</div>
          <div className="card-container">
            {experienceData.map((i) => (
              <div className="experience-card">
                <div className="icon">
                  <IoBookmarksOutline />
                </div>
                <div className="card-text">
                  <p className="card-date">{i.date}</p>
                  <h4 className="card-title">{i.title}</h4>
                  <p className="card-company">{i.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="education">
          <div className="title">تحصیلات </div>
          <div className="card-container">
            {educationData.map((i) => (
              <div className="education-card">
                <div className="icon">
                  <IoBookmarksOutline />
                </div>
                <div className="card-text">
                  <p className="card-date">{i.date}</p>
                  <h4 className="card-title">{i.title}</h4>
                  <p className="card-company">{i.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="testinomials">
        <div className="title">
          <h4>رضایت مشتریان</h4>
          <h1>مشتریان چی میگن !</h1>
        </div>
        <div className="testinomials-card__container">
          <Swiper
            modules={Navigation}
            slidesPerView={1}
            breakpoints={{
              870: { slidesPerView: 2 },
            }}
            loop={true}
            spaceBetween={20}
            id="mySwiper"
          >
            {clientTestinomials.map((i) => (
              <SwiperSlide>
                <div className="client-card">
                  <img src={i.profile} alt="" />
                  <div className="content">{i.text}</div>
                  <div className="author">
                    <p> {i.name}</p>
                    <p>{i.role}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
            <div className="custom-prev">←</div>
            <div className="custom-next">→</div>
          </Swiper>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default About;
