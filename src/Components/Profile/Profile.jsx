import React from "react";
import "./Profile.css";
import { FaInstagram } from "react-icons/fa6";
import { FiGithub } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";
import { FaTelegramPlane } from "react-icons/fa";
import avatar from "../../Images/ProfileImage/profile.png";
import circus from "../../Images/ProfileImage/circus.png";
import man from "../../Images/ProfileImage/man.png";
import ProfilePicture from "../ProfilePicture/ProfilePicture";
const Profile = ({ themeIndex }) => {
  return (
    <div id="profile">
      <ProfilePicture themeIndex={themeIndex} />
      <div className="title">
        <h1>ینتوس والکر</h1>
        <p>من یه تراح سایت در کرج هستم</p>
      </div>
      <div className="socials">
        <div className="instagram">
          <FaInstagram />
          <p>instagram</p>
        </div>
        <div className="twitter">
          <FaXTwitter />
          <p>twitter</p>
        </div>
        <div className="github">
          <FiGithub />
          <p> github</p>
        </div>
        <div className="telegram">
          <FaTelegramPlane />
          <p>telegram</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
