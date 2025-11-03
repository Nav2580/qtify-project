import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./Carousel.css";
import LeftNav from "./LeftNav";
import RightNav from "./RightNav";
import AlbumCard from "../Card/AlbumCard";

const Carousel = ({ items }) => {
  return (
    <div className="carousel-container">
      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={4}
        navigation={{
          prevEl: ".left-nav",
          nextEl: ".right-nav",
        }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
      >
        {items.map((item) => (
          <SwiperSlide key={item.id}>
            <AlbumCard
              image={item.image}
              title={item.title}
              follows={item.follows || 0} 
              likes={item.likes || 0}   
              isSong={item.isSong || false} 
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <LeftNav />
      <RightNav />
    </div>
  );
};

export default Carousel;
