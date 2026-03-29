import React from "react";
import Title from "./Title";
import { assets } from "../assets/assets";

const NewsLetter = () => {
  return (
    <div>
      <div className="flex flex-col items-center max-w-5xl lg:w-full r  px-8 py-12  mx-2 lg:mx-auto my-30 rounded-2xl bg-gray-950">
        <Title
          title="Stay Inspired"
          subTitle="join our newsletter and be the first to discoverd news updates,exclusive offers and inspiration"
          className="font-playfair font-semibold mt-20 text-white"
        />

        <div className="flex  flex-col gap-3 md:flex-row items-center justify-center  mt-6 ">
          <input
            type="text"
            placeholder="Enter your email"
            className="bg-gray-400 rounded-2xl px-4 py-2 border border-white outline-none max-w-66 w-full"
          />
          <button className="bg-black text-white flex items-center justify-center gap-2 p-4 py-2 md:px-7 rounded-1xl">
            Subscribe
            <img
              src={assets.arrowIcon}
              alt="arrowIcon"
              className="transition-all invert group-hover:transalte-x-1 cursor-pointer w-3.5"
            />
          </button>
        </div>
        <p className="text-gray-500 font-playfair mt-5 text-center text-xl">
          By subscribing your agree to out Privacy policy and consent to receive
          updates
        </p>
      </div>
    </div>
  );
};

export default NewsLetter;
