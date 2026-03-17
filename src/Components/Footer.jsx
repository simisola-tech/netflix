import "./Css/Footer.css";

const Footer = () => {
  return (
    <div className="FooterContainer">
      <div className="FooterHolder">
        <div className="footerTop">
          <p>
            Ready to watch? Enter your email to create or restart your
            membership.
          </p>
          <div className="btnfooterholder">
            <input
              type="text"
              placeholder="Email address"
              className="footerinput"
            />
            <button className="btnfooter">Get Started</button>
          </div>
        </div>
        <div className="footermiddle">
          <div className="footer_text">
            <ul>
              <li>FAQ</li>
              <li>Investor Relations</li>
              <li>Privacy</li>
              <li>Speed Test</li>
            </ul>
          </div>
          <div className="footer_text">
            <ul>
              <li>Help Center</li>
              <li>Jobs</li>
              <li>Cookie Preferences</li>
              <li>Legal Notices</li>
            </ul>
          </div>
          <div className="footer_text">
            <ul>
              <li>Account</li>
              <li>Ways to Watch</li>
              <li>Corporate Information</li>
              <li>Only on Netflix</li>
            </ul>
          </div>
          <div className="footer_text">
            <ul>
              <li>Media Center</li>
              <li>Terms of Use </li>
              <li>Contact Us</li>
            </ul>
          </div>
        </div>
        <div className="footerbottom">
          <p>Netflix Nigeria</p>
          <small>
            This page is protected by Google reCAPTCHA to ensure you're not a
            bot. <span>Learn more.</span>
          </small>
        </div>
      </div>
    </div>
  );
};

export default Footer;
