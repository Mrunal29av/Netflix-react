import React from "react";
import "../Home.css";

import Alice from "../assets/Acclaimed-shows/Alice.jpg";
import Allofusdead from "../assets/Acclaimed-shows/Allofusdead.jpg";
import The100 from "../assets/Acclaimed-shows/the100.jpg";
import StrangerThings from "../assets/Acclaimed-shows/starnger-things.jpg";
import Tangerines from "../assets/Acclaimed-shows/tangerines.jpg";

const AcclaimedShows = () => {
  return (
    <>
      <h1 className="section-title">Critically Accalimed TV shows</h1>
      <br/>

      <div className="Acclaimed-shows">
        <img src={Alice} alt="Alice" />
        <img src={Allofusdead} alt="All of Us Are Dead" />
        <img src={The100} alt="The 100" />
        <img src={StrangerThings} alt="Stranger Things" />
        <img src={Tangerines} alt="Tangerines" />
      </div>
    </>
  );
};

export default AcclaimedShows;
