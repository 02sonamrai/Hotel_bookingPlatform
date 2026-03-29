import React from "react";
import { assets, exclusiveOffers } from "../assets/assets";
import Title from "./Title";

const ExclusiveOffers = () => {
  return (
    <div className="flex  flex-col items-center px-6 md:px-16 lg:px-24 xl:px-32 pt-20 pb-30 ">
      <div className="flex flex-col md:flex-row items-center justify-between w-full">
        <Title
          align="left"
          title="Exclusive Offer"
          subTitle="Take advantage of our limited times offers and special packages to enchance your stay and create unforgetabble memories."
        />
        <button className="group flex items-center gap-2 font-medium cursor-pointer ma-md:mt-12">
          View All Offers
          <img
            src={assets.arrowIcon}
            alt="arrow Icon"
            className="group-hover:translate-x-1 transition-all "
          />
        </button>
      </div>
      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-13">
          {exclusiveOffers.map((item) => (
            <div
              key={item._id}
              className="group relative flex flex-col items-start justify-between gap-1 pt-12 md:pt-18 px-4 rounded-xl text-white bg-no-repeat bg-cover bg-center"
              style={{ backgroundImage: `url(${item.image})` }}
            >
              <p className="bg-white text-gray-700 px-3 py-2  top-4 left-4 font-medium  rounded-full ">
                {item.priceOff}%OFF
              </p>
              <div >
                <p className="text-2xl font-playfair font-medium">{item.title}</p>
                <p className="text-xm  font-medium mt-3">{item.description}</p> 
                <p className="text-xm mt-3" >Expires :{item.expiryDate}</p>
              </div>
              <button className="flex items-center gap-2 font-medium cursor-pointer mt-4 mb-5">
                View Offers
                <img
                  className="invert group-hover:translate-x-1 transition-all"
                  src={assets.arrowIcon}
                  alt="arrowIcon"
                />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExclusiveOffers;
