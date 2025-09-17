import React from "react";
import crawl from "../assets/suspense-movie/crawl.jpg";
import DontBreath from "../assets/suspense-movie/dont-breath.jpg";
import EscapeRoom from "../assets/suspense-movie/escaper-room.jpg";
import PreyForDevil from "../assets/suspense-movie/preyfordevil.jpg";
import thesilence from "../assets/suspense-movie/thesilence.jpg";
import theinvitation from "../assets/suspense-movie/theinvitation.jpg";

const SuspenseMovies = () => {
  return (
    <>
      <h1 className="section-title">Suspence Movies</h1>

      <br />
      <div className="suspense-movies">
        <img src={crawl} alt="" />
        <img src={DontBreath} alt="Don't Breath" />
        <img src={EscapeRoom} alt="Escape Room" />
        <img src={PreyForDevil} alt="Prey for Devil" />
        <img src={theinvitation} alt="" />
        <img src={thesilence} alt="The Silence" />
      </div>
    </>
  );
};

export default SuspenseMovies;
