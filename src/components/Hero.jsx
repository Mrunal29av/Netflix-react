import React from "react";
import "../Home.css";
import Navbar from "./Navbar";


const Hero = () => {
  return (
    <div className="hero">
        <Navbar/>
      <div className="overlay"></div>
      <div className="content">
        <h1>Joker</h1>
        <p className="rank">#1 in TV Shows Today</p>
        <p className="description">
          When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural
          forces and one strange little girl.
        </p>
        <div className="buttons">
          <button className="play"><i className="fas fa-play"></i> Play</button>
          <button className="my-list"><i className="fas fa-plus"></i> My List</button>
        </div>
        <div className="details">
          <span className="badge">TV-14</span>
          <i className="fas fa-volume-mute"></i>
        </div>
      </div>
    </div>
  );
};

export default Hero;
