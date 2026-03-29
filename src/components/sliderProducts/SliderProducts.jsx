import React from "react";
import Products from "./Products";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation, Autoplay } from "swiper/modules";

const SliderProducts = ({ data, title }) => {

  return (
    <section className="py-10 ">
      <div className="max-w-325 mx-auto ">
        <div className=" border-b-2 border-zinc-200 relative my-5 mx-10 md:mx-0">
          <h2 className="md:text-4xl text-2xl text-blue-500 capitalize font-semibold my-2">
            {title}
          </h2>
          <p className="text-zinc-600  md:text-lg text-base  mb-4">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quod,
            amet?
          </p>
          <span className="bg-blue-400 w-25 h-0.5 absolute"></span>
        </div>

        <Swiper
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          loop={true}
          spaceBetween={10}
          navigation={true}
          watchOverflow={true}
          modules={[Pagination, Navigation, Autoplay]}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            640: {
              slidesPerView: 2,
            },
            800: {
              slidesPerView: 3,
            },
            1024: {
              slidesPerView: 4,
            },
            1350: {
              slidesPerView: 5,
            },
          }}
          className="mySwiper"
        >
          {data.map((item) => {
            return (
              <SwiperSlide>
                <Products item={item} />
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
};

export default SliderProducts;
