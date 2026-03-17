import React from "react";
import "./Css/Hero.css";
import { ImageCard, textCard } from "./HeroCard";

const Hero = () => {
  return (
    <main className="HeroContainer">
      <article>
        <div className="text1">
          <h2>Trending Now</h2>
        </div>
        <nav className="CardsHolder1">
          {ImageCard.map((items) => (
            <div className="Cards" key={items.id}>
              <img src={items.image} alt="" />
            </div>
          ))}
        </nav>
        <div className="text2">
          <h2>More Reason to Join</h2>
        </div>
        <nav className="CardsHolder2">
          {textCard.map((items) => (
            <div className="Cards" key={items.id}>
              <h2>{items.text}</h2>
              <p>{items.word}</p>
              <img src={items.icon} alt="" />
            </div>
          ))}
        </nav>
      </article>
    </main>
  );
};

export default Hero;
