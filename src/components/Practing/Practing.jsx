import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

export default function Practing() {
  return (
    <div className="bg-black text-white p-10">

      <h2 className="text-xl mb-6">My Swiper</h2>

      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={20}
        breakpoints={{
          0: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >

        <SwiperSlide>
          <div className="bg-gray-800 p-8 rounded-xl">Slide 1</div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="bg-gray-800 p-8 rounded-xl">Slide 2</div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="bg-gray-800 p-8 rounded-xl">Slide 3</div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="bg-gray-800 p-8 rounded-xl">Slide 4</div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="bg-gray-800 p-8 rounded-xl">Slide 5</div>
        </SwiperSlide>

      </Swiper>

    </div>
  );
}
