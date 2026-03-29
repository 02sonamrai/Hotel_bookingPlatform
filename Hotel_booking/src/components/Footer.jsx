import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-5 bg-gray-300 px-5 py-8">
      <div>
        <img src={assets.logo} alt="logo" className="mb-4 h-6 md:h-8 invert" />
        <p className="">
          Discover the world's most extraordinary places to stay,from bouqtique
          hotels to luxury villas and private island
        </p>
        <div className=" flex items-center gap-3 mt-5">
          <img
            src={assets.facebookIcon}
            alt="facebook"
            className="w-6 hover: cursor-pointer"
          />
          <img src={assets.twitterIcon} alt="twitter" className="w-6" />
          <img src={assets.linkendinIcon} alt="linkedin" className="w-6" />
          <img src={assets.instagramIcon} alt="insta" className="w-6" />
        </div>
      </div>

      <div className=" ">
        <p className="font-medium text-xl mb-4 ">Company</p>
        <ul>
          <li>
            <a href="#">About</a>
          </li>
          <li>
            <a href="#">Careers</a>
          </li>
          <li>
            <a href="#">Press</a>
          </li>
          <li>
            <a href="#">Blog</a>
          </li>
          <li>
            <a href="#">Patners</a>
          </li>
        </ul>
      </div>

      <div>
        <p className="font-medium text-xl mb-4 ">Support</p>
        <ul>
          <li>
            <a href="#">Help Center</a>
          </li>
          <li>
            <a href="#">Safety Information</a>
          </li>
          <li>
            <a href="#">Cancellation Options</a>
          </li>
          <li>
            <a href="#">Contact Us</a>
          </li>
          <li>
            <a href="#">Accessibility</a>
          </li>
        </ul>
      </div>

      <div>
        <p className="font-medium text-xl mb-4">Stay Updated</p>
        <p>Subscribe to our newsletter for inspiration and special offers.</p>
        <div className=" flex items-center">
          <input
            type="text"
            placeholder="Enter your Email"
            className="mt-5 bg-gray-600 px-3 py-2 border border-white rounded-2xl text-white outline-none"
          />
          <button className="bg-black p-3 py-3 mt-4 rounded-2xl  group-hover:translate-x-1 transition-all">
            <img src={assets.arrowIcon} alt="arrowIcon" className=" invert " />
          </button>
        </div>
      </div>

      <div className="">
        <div className="">
        <div>
          <p>@ {new Date().getFullYear()} QuickStay.All rights reserved</p>
        </div>
        <div>
          <ul className="flex items-center  gap-4 mt-5 ">
            <li>
              <a href="#">Privacy</a>
            </li>
            <li>
              <a href="#">Terms</a>
            </li>
            <li>
              <a href="#">Sitemap</a>
            </li>
          </ul>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Footer;
