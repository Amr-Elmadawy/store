import React from "react";

const SliderProductsLoading = () => {
  return (
    <div className="mt-35 mx-auto max-w-325">
      <div className="animate-pulse bg-white p-4 rounded-xl ">
        <h2 className="md:h-10 h-5 bg-gray-200 rounded mb-4 md:w-60 w-30"></h2>
        <p className="md:h-8 h-4 bg-gray-200 rounded md:w-120 w-60 md:mb-4 mb-2"></p>
        <p className="h-0.5  bg-gray-200 rounded  mb-2"></p>
      </div>
      <div className="flex md:flex-row flex-col gap-3 p-4">
        <div className="animate-pulse bg-white p-4 rounded  border md:mx-0 mx-auto border-gray-200">
          <div className="h-50 bg-gray-200 rounded mb-4 w-60"></div>
          <div className="h-7 bg-gray-200 rounded w-50 mx-auto  mb-2"></div>
          <div className="h-5 bg-gray-200 rounded w-50  mx-auto mb-2"></div>
          <div className="h-5 bg-gray-200 rounded w-50 mx-auto   mb-2"></div>
        </div>
        <div className="animate-pulse bg-white p-4 rounded  border md:mx-0 mx-auto border-gray-200">
          <div className="h-50 bg-gray-200 rounded mb-4  w-60"></div>
          <div className="h-5 bg-gray-200 rounded w-50 mx-auto mb-2"></div>
          <div className="h-5 bg-gray-200 rounded w-50 mx-auto mb-2"></div>
          <div className="h-5 bg-gray-200 rounded w-50 mx-auto  mb-2"></div>
        </div>
        <div className="animate-pulse bg-white p-4 rounded  border md:mx-0 mx-auto border-gray-200 ">
          <div className="h-50 bg-gray-200 rounded mb-4 w-60"></div>
          <div className="h-5 bg-gray-200 rounded w-50 mx-auto mb-2"></div>
          <div className="h-5 bg-gray-200 rounded w-50 mx-auto mb-2"></div>
          <div className="h-5 bg-gray-200 rounded w-50 mx-auto  mb-2"></div>
        </div>
      </div>
    </div>
  );
};

export default SliderProductsLoading;
