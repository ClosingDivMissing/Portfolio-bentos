import React from "react";
import avatar from "../../Images/ProfileImage/profile.png";
import circus from "../../Images/ProfileImage/circus.png";
import man from "../../Images/ProfileImage/man.png";
import "./ProfilePicture.css";
const ProfilePicture = ({ themeIndex }) => {
  return (
    <div id="profile-picture">
      <img
        src={circus}
        alt=""
        style={{ filter: `hue-rotate(${themeIndex[0].hue}deg)` }}
        className="bg-image"
      />
      <img className="avatar-img" src={man} alt="" />
    </div>
  );
};

export default ProfilePicture;
