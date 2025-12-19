import React from "react";
import "./Sponsor.css";

const Sponsor = ({ logos = [], title = "Our Partners", subtitle }) => {
  return (
    <>
      <div className="logos">
        <div className="logo-slide">
          {logos.map((logo, index) => (
            <img key={index} src={logo.src} alt={logo.alt || "Sponsor Logo"} />
          ))}
        </div>
        <div className="logo-slide">
          {logos.map((logo, index) => (
            <img key={index + logos.length} src={logo.src} alt={logo.alt || "Sponsor Logo"} />
          ))}
        </div>
      </div>
      <div className="partner-container">
        <p id="partner">{title}</p>
        {subtitle && <p id="partner-text">{subtitle}</p>}
      </div>
    </>
  );
};

export default Sponsor;
