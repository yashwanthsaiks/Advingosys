import React from "react";
import "./HoverCard.css";


const HoverCard = ({ title, imgSrc, pdfLink,description }) => {
  return (
    <div className="container">
    <div className="card-wrapper">
        <ul className="card-list">
            <li className="card-item">
                <div className="card-link">
                    <img src={imgSrc} className="card-image" alt={title}/>
                    <p className="badge">{title}</p>
                    <h2 className="card-title">{description}</h2>
                    <button className="card-button
                    material-symbols-rounded"  onClick={() => window.open(pdfLink, "_blank", "noopener,noreferrer")}>View</button>
                    
                </div>
            </li>
        </ul>
    </div>
</div>
  );
};

export default HoverCard;
