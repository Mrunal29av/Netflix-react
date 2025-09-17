import React from "react";
import "../Home.css";
import DontListen from "../assets/psycological-movies/dont-listen.jpg";
import MayTheDevilTakeYou from "../assets/psycological-movies/May-the-devil-take-you.jpg";
import Run from "../assets/psycological-movies/Run.jpg";
import TheDeleverance from "../assets/psycological-movies/The-deleverance.jpg";
import TheForest from "../assets/psycological-movies/The-forest.jpg";
import TheTallGrass from "../assets/psycological-movies/The-tall-grass.jpg";

const PsycologicalMovies = () => {
  return (
    <>
        <h1 className="section-title">Psycological Movies</h1>
           <br/>


    <div className="Psycological">
      <img src={DontListen} alt="Don't Listen" />
      <img src={MayTheDevilTakeYou} alt="May the Devil Take You" />
      <img src={Run} alt="Run" />
      <img src={TheDeleverance} alt="The Deliverance" />
      <img src={TheForest} alt="The Forest" />
      <img src={TheTallGrass} alt="The Tall Grass" />
    </div>
    </>
  );
};

export default PsycologicalMovies;
