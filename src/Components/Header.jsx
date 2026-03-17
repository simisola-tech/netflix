import React from "react";
import "./Css/Header.css";
import Logo from "../assets/Netflix_Logo_PMS.png";
import { FaChevronRight } from "react-icons/fa6";

const Header = () => {
  return (
    <section>
      <header className="headerContainer">
        <img src={Logo} alt="logo" />
        <button className="btn">Sign In</button>
      </header>
      <div className="heroContainer">
        <h1>Unlimited Movies, TV shows, and more</h1>
        <h3>Start at ₦2,500. cancel anytime.</h3>
        <p>
          Ready to watch? Enter your email to create or restart your membership.
        </p>

        <div className="textHolder">
          <input type="text" placeholder="Email Address" />
          <button className="btn1">
            Get Started <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Header;
