import React from "react";
import Hero from "./Hero";
import "../Home.css";
import WatchNext from "./WatchNext";
import AcclaimedShows from "./AcclaimedShows";
import SuspenseMovies from "./SuspenseMovies";
import PsycologicalMovies from "./PsycologicalMovies";
import IndianMovies from "./IndianMovies";

const HomePage = () => {
  return (
    <div>
      <Hero />
      <br />
      <WatchNext />
      <AcclaimedShows />
      <SuspenseMovies />
      <PsycologicalMovies />
      <IndianMovies />
    </div>
  );
};

export default HomePage;
