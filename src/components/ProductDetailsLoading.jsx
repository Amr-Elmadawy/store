import React from "react";
import SliderProductsLoading from "./sliderProducts/SliderProductsLoading";

const ProductDetailsLoading = () => {
  return (
    <div>
      <div className="mx-auto max-w-325 mt-50">
        <div className="flex md:flex-row flex-col md:justify-start justify-center items-center gap-20">
          <div className="animate-pulse md:h-120 h-80 md:w-120 w-80 bg-gray-200"></div>
          <div className="animate-pulse flex flex-col justify-center">
            <div className="md:w-150 w-70 h-10 mb-10 bg-gray-200"></div>
            <div className="md:w-150 w-70 h-6 mb-10 bg-gray-200"></div>
            <div className="md:w-150 w-70 h-6 mb-10 bg-gray-200"></div>
            <div className="md:w-150 w-70 h-6 mb-10 bg-gray-200"></div>
            <div className="md:w-150 w-70 h-6 mb-10 bg-gray-200"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsLoading;
