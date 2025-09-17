import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

import netflixLogo from "../assets/netflix_logo.png";
import hitImg from "../assets/Hit.webp";
import chaavaImg from "../assets/chaava.jpg";
import royalsImg from "../assets/Royals.jpg";
import sikandarImg from "../assets/sikandar.jpg";
import diplomatImg from "../assets/thediplomat.jpg";
import kdramaImg from "../assets/kdrama.jpg"; 

const LoginPage = () => {
  const navigate = useNavigate();

  return (
    <div>
      <header className="login-header">
        <div className="overlay"></div>

        <nav className="navbar">
          <img src={netflixLogo} className="logo" alt="Netflix" />
          <div>
            <select className="language">
              <option>English</option>
              <option>हिन्दी</option>
            </select>
            <button className="signin-btn">Sign In</button>
          </div>
        </nav>

        <div className="hero-text">
          <h1>Unlimited movies, TV</h1>
          <h2>shows and more</h2>
          <p>Starts at ₹149. Cancel at any time.</p>

          <div className="email-form">
            <input type="email" placeholder="Email address" />
            <button onClick={() => navigate("/home")}>Get Started</button>
          </div>
        </div>
      </header>

      <div className="center">
        <div className="trending-section">
          <h2>Trending Now</h2>
          <div className="trending-cards">
            <div className="card"><img src={hitImg} alt="HIT The Third Case" /></div>
            <div className="card"><img src={chaavaImg} alt="Chaava" /></div>
            <div className="card"><img src={royalsImg} alt="The Royals" /></div>
            <div className="card"><img src={sikandarImg} alt="Sikandar" /></div>
            <div className="card"><img src={diplomatImg} alt="The Diplomat" /></div>
            <div className="card"><img src={kdramaImg} alt="Kdrama" /></div>
          </div>
        </div>
      </div>

      <section className="reasons-section">
        <h2 className="reasons-heading">Reasons to join Netflix</h2>
        <div className="card-container">
          <div className="Reasoncard">
            <h3>Enjoy on your TV</h3>
            <p>Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.</p>
            <img src="https://img.icons8.com/fluency/96/television.png" alt="TV" />
          </div>

          <div className="Reasoncard">
            <h3>Download shows to watch offline</h3>
            <p>Save your favourites easily and always have something to watch.</p>
            <img src="https://img.icons8.com/fluency/96/download.png" alt="Download" />
          </div>

          <div className="Reasoncard">
            <h3>Watch everywhere</h3>
            <p>Stream unlimited movies and TV shows on your phone, tablet, laptop and TV.</p>
            <img src="https://img.icons8.com/fluency/96/telescope.png" alt="Telescope" />
          </div>

          <div className="Reasoncard">
            <h3>Create profiles for kids</h3>
            <p>Send kids on adventures with their favourite characters in a space made just for them — free with your membership.</p>
            <img src="https://img.icons8.com/emoji/96/smiling-face.png" alt="Faces" />
          </div>
        </div>
      </section>

      <div className="question-section">
        <h1>Frequently asked questions</h1>
        <details><summary>What is Netflix?</summary><p>Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more.</p></details>
        <details><summary>How much does Netflix cost?</summary><p>Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. ₹149–₹649/month.</p></details>
        <details><summary>Where can I watch?</summary><p>Watch anywhere, anytime. Sign in to watch instantly on the web or via app.</p></details>
        <details><summary>How do I cancel?</summary><p>Netflix is flexible. You can cancel your account online in two clicks. No cancellation fees.</p></details>
        <details><summary>What can I watch on Netflix?</summary><p>Netflix has a vast library of feature films, TV shows, anime, Netflix originals, and more.</p></details>
        <details><summary>Is Netflix good for kids?</summary><p>Netflix Kids experience includes parental controls and lets kids watch age-appropriate content in their own profile.</p></details>
      </div>
    </div>
  );
};

export default LoginPage;
