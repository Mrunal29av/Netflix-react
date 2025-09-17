import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import LoginPage from "./components/LoginPage";
import HomePage from "./components/HomePage";
import NavbarHome from "./Pages/NavbarHome";
import TvShow from "./Pages/TvShow";
import MyList from "./Pages/MyList";
import Movies  from "./Pages/Movies";
import NewAndPopular from "./Pages/NewAndPopular";

import NotFound from "./Pages/NotFound"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/navbarhome" element={<NavbarHome />} />
        <Route path="/tvshow/:id/:name" element={<TvShow />} />
        <Route path="/movies" element={<Movies/>}/>
        <Route path="/mylist" element={<MyList/>}/>
        <Route path="/new-popular" element={<NewAndPopular/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </Router>
  );
}

export default App;
