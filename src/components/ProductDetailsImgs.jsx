import React from 'react'

export const ProductDetailsImgs = ({product ,activeImages ,setActiveImages}) => {
  return (
              <div className="flex justify-center items-center flex-col ">
                <div className="md:w-110 mb-5 flex justify-center items-center object-cover">
                  <img src={activeImages} alt={product.title} />
                </div>
                <div className="flex md:justify-start justify-center items-center md:w-110  flex-wrap ">
                  {product.images.map((img, i) => {
                    return (
                      <img
                        key={i}
                        src={img}
                        alt={product.title}
                        className={`w-[25%]  cursor-pointer`}
                        onClick={() => {
                          setActiveImages(img);
                        }}
                      />
                    );
                  })}
                </div>
              </div>
  )
}
