import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import "./ExplorationCard.css";
import HoverCard from '../HoverCard/HoverCard';

const ExplorationCard = ({ cards }) => {
  return (
    <div className="card-carousel">
      <Swiper
        modules={[Navigation, Pagination, Scrollbar, A11y]}
        spaceBetween={20}
        slidesPerView={2}
        navigation
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
      >
        {cards.map((card, index) => (
          <SwiperSlide key={index}>
            <HoverCard title={card.title} description={card.description} imgSrc={card.imgScr} pdfLink={card.pdfLink} />
          </SwiperSlide>
        ))}
      </Swiper>
      
    </div>
  );
};

export default ExplorationCard;
