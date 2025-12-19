import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import LazyLoad from 'react-lazyload';
import './Card.css';

const Spinner = () => (
  <div className="spinner-container">
    <div className="spinner"></div>
  </div>
);

const Card = ({ id, title, description, imageSrc, onReadMore }) => {
  const navigate = useNavigate();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  return (
    <LazyLoad height={200} offset={100}>
      <article className="card">
        {!imageLoaded && !imageError && <Spinner />}
        
        {imageError && (
          <div className="image-error">
            <p>Failed to load image</p>
          </div>
        )}
        
        <img
          className={`card__background ${imageLoaded ? 'loaded' : 'loading'}`}
          src={imageSrc}
          alt={title || "Card image"}
          width="1920"
          height="2193"
          onLoad={() => setImageLoaded(true)}
          onError={() => {
            setImageLoaded(true);
            setImageError(true);
          }}
        />
        
        <div className="card__content | flow">
          <div className="card__content--container | flow">
            <p className="card__title">{title}</p>
            <p className="card__description">{description}</p>
          </div>
          <button 
            className="card__button" 
            onClick={() => navigate("/Service/" + id)}
          >
            Read more
          </button>
        </div>
      </article>
    </LazyLoad>
  );
};

export default Card;