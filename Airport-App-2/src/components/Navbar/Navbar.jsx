import { useState } from "react";
import { NavLink } from "react-router";
import "./Navbar.css";
import AeroTrack from "../../assets/AeroTrack.png";

const Navbar = () => {
  const [menu, setMenu] = useState("home");

  return (
    <div className="navbar">
      <img src={AeroTrack} alt="logo" className="logo" draggable={false}/>
      <div className="navbar_right">
        <ul className="navbar_menu">
          <li>
            <NavLink draggable={false}
              to="/dashboard"
              onClick={() => setMenu("dashboard")}
              className={menu === "dashboard" ? "active" : ""}
            >
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink draggable={false}
              to="/map"
              onClick={() => setMenu("map")}
              className={menu === "map" ? "active" : ""}
            >
              Map
            </NavLink>
          </li>
          <li>
            <NavLink draggable={false}
              to="/settings"
              onClick={() => setMenu("settings")}
              className={menu === "settings" ? "active" : ""}
            >
              Settings
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
