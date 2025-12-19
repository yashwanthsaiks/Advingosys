import React from "react";
import "./GenAISection.css";

const GenAISection = ({ title, cards }) => {
  return (
    <div
      className="genai-section"
    >
      <h1 className="genai-heading">{title}</h1>
      <br />
      <div className="genai-cards">
        {cards.map((card, index) => (
          <React.Fragment key={index}>
            {/* Card */}
            <div className="genai-card">
              {card.icon && <card.icon className="genai-icon" />}
              <h3>{card.text}</h3>
              <p className="genai-description">{card.description}</p>
            </div>

            {/* Divider (Not after the last card) */}
            {index < cards.length - 1 && <div className="genai-divider"></div>}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default GenAISection;
