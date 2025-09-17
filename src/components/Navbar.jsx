import React from "react";
import { Link } from "react-router-dom";
import "../Home.css";
import logo from "../assets/netflix_logo.png";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src={logo} alt="Netflix Logo" />
      </div>

      <ul className="nav-links">
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/tvshow">TV Shows</Link></li>
        <li><Link to="/movies">Movies</Link></li>
        <li><Link to="/new-popular">New & Popular</Link></li>
        <li><Link to="/mylist">My List</Link></li>
      </ul>

      <div className="nav-icons">
        <i className="fa fa-search"></i>
        <i className="fa fa-bell"></i>
        <img
          className="avatar"
          src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
          alt="User Avatar"
        />
      </div>
    </nav>
  );
};

export default Navbar;
