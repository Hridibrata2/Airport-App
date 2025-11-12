import React from "react";
import { useNavigate } from "react-router";
import "../styles/Welcome.css";

const Welcome = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/dashboard");
  }
  return (
    <div className="welcome_container">
      <ul className="welcome_container_list">
        <li className="welcome_container_header"><h2>Welcome To AeroTrack</h2></li>
        <li className="welcome_container_text"><p>Discover your connections, track skies</p></li>
        <li className="welcome_container_image"><img src="https://static1.simpleflyingimages.com/wordpress/wp-content/uploads/2023/09/airbus-livery-a350-by-tom-boon-from-sf.jpg" alt="" /></li>
        <li className="welcome_container_button"><button onClick={handleClick}>Get Started</button></li>
      </ul>
    </div>
  );
};

export default Welcome;
