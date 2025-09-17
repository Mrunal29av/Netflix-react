import React from "react";
import "../Home.css";
import Bulbul from "../assets/Indian-movies/Bulbul.jpg";
import Roohi from "../assets/Indian-movies/Roohi.jpg";
import Shaitaan from "../assets/Indian-movies/shaitaan.jpg";
import Ghoststories from "../assets/Indian-movies/Ghoststories.jpg"
import Bhoolbhoolaiya2 from "../assets/Indian-movies/Bhoolbhoolaiya2.jpg";

const IndianMovies = () => {
  return (
    <>
    <h1 className="section-title">Indian Movies</h1>
    <br />
      <div className="Indian-movie">
        <img src={Bhoolbhoolaiya2} alt="Bhoolbhoolaiya2" />
        <img src={Bulbul} alt="Bulbul" />
        <img src={Ghoststories} alt="GhostStories" />
        <img src={Roohi} alt="Roohi" />
        <img src={Shaitaan} alt="Shaitaan" />
      </div>
    </>
  );
};

export default IndianMovies;
