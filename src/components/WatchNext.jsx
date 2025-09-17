import React from "react";
import "../Home.css";
import Crawl from "../assets/Watch-next/Crawl.jpg";
import FinalDestination from "../assets/Watch-next/Final-destination.jpg";
import TheExorcist from "../assets/Watch-next/the-exorcist.jpg";
import UnderParis from "../assets/Watch-next/Under-paris.jpg";
import IT from "../assets/Watch-next/IT.jpg";

const WatchNext = () => {
  return (
    <>
      <h1 className="section-title">Watch Next</h1>
      <br />

      <div className="watch-next">
        <img src={Crawl} alt="Crawl" />
        <img src={FinalDestination} alt="Final-destination" />
        <img src={TheExorcist} alt="The exorcist" />
        <img src={UnderParis} alt="Under-paris" />
        <img src={IT} alt="IT" />
      </div>
    </>
  );
};

export default WatchNext;
