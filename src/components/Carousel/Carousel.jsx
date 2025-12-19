import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import PropTypes from "prop-types";
import "./Carousel.css";

const Carousel = ({ slides, loop = true, autoplay = true, autoplayDelay = 4000 }) => {
  const autoplayOptions = autoplay ? [Autoplay({ delay: autoplayDelay })] : [];
  const [emblaRef] = useEmblaCarousel({ loop }, autoplayOptions);

  return (
    <div className="embla" ref={emblaRef}>
      <div className="embla__container">
        {slides.map((slide, index) => (
          <div className="embla__slide" key={index}>
            <div className="image-container">
              <img src={slide.image} alt={slide.alt} />
              <div className="slide-text">
                <h1>{slide.title}</h1>
                <p>{slide.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Prop Types for validation
Carousel.propTypes = {
  slides: PropTypes.arrayOf(
    PropTypes.shape({
      image: PropTypes.string.isRequired,
      alt: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
    })
  ).isRequired,
  loop: PropTypes.bool,
  autoplay: PropTypes.bool,
  autoplayDelay: PropTypes.number,
};

export default Carousel;
