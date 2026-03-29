// import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router";
import Banner1 from "../../assets/banner_Hero1.jpg";
import Banner2 from "../../assets/banner_Hero2.jpg";
import Banner3 from "../../assets/banner_Hero3.jpg";

const Hero = () => {
  return (
    <section className="mt-40 md:mb-20">
      <div className="max-w-325 mx-auto ">
        <Swiper
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          loop={true}
          modules={[Autoplay]}
          className="mySwiper  relative h-[30vh] md:h-[70vh]  "
        >
          <SwiperSlide>
            <div className="relative ">
              <img src={Banner1} alt="Banner" className="w-full h-full object-cover" />
              <div className="absolute inset-0 px-10 flex flex-col  justify-center">
                <h3 className="md:text-[2vh] text-[14px] italic uppercase ">
                  mini-x6u speaker
                </h3>
                <h4 className="md:text-5xl text-[18px] font-semibold text-blue-400 capitalize">
                  led bluetooth <br /> speaker lamp
                </h4>
                <p className="text-[14px] md:text-xl font-semibold text-zinc-400 my-1 md:my-10 ">
                  Support 3.5mm Jake Audio Input
                </p>
                <Link
                  to={"/"}
                  className=" w-fit rounded-full bg-linear-to-b from-blue-600 to-blue-400 md:px-5 px-2 md:py-2 py-1 text-[14px]  text-white transition hover:scale-105"
                >
                  Shop Now
                </Link>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="relative ">
              <img
                src={Banner2}
                alt="Banner"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 px-10 flex flex-col  justify-center">
                <h3 className="md:text-[2vh] text-[14px] italic uppercase ">
                  mini-x6u speaker
                </h3>
                <h4 className="md:text-5xl text-[18px] font-semibold text-blue-400 capitalize">
                  led bluetooth <br /> speaker lamp
                </h4>
                <p className="text-[14px] md:text-xl font-semibold text-zinc-400 my-1 md:my-10">
                  Support 3.5mm Jake Audio Input
                </p>
                <Link
                  to={"/"}
                  className=" w-fit rounded-full bg-linear-to-b from-blue-600 to-blue-400 md:px-5 px-2 md:py-2 py-1 text-[14px]  text-white transition hover:scale-105"
                >
                  Shop Now
                </Link>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="relative ">
              <img
                src={Banner3}
                alt="Banner"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 px-10 flex flex-col  justify-center">
                <h3 className="md:text-[2vh] text-[14px] italic uppercase ">
                  mini-x6u speaker
                </h3>
                <h4 className="md:text-5xl text-[18px] font-semibold text-blue-400 capitalize">
                  led bluetooth <br /> speaker lamp
                </h4>
                <p className="text-[14px] md:text-xl font-semibold text-zinc-400 my-1 md:my-10">
                  Support 3.5mm Jake Audio Input
                </p>
                <Link
                  to={"/"}
                  className=" w-fit rounded-full bg-linear-to-b from-blue-600 to-blue-400 md:px-5 px-2 md:py-2 py-1 text-[14px]  text-white text-sm md:text-base transition hover:scale-105"
                >
                  Shop Now
                </Link>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
};

export default Hero;
