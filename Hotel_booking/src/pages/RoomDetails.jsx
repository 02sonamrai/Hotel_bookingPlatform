import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  assets,
  facilityIcons,
  roomCommonData,
  roomsDummyData,
} from "../assets/assets";
import StarRating from "../components/StarRating";

const RoomDetails = () => {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [mainImage, setManinImage] = useState(null);

  useEffect(() => {
    const foundRoom = roomsDummyData.find((room) => room._id === id);

    if (foundRoom) {
      setRoom(foundRoom);
      setManinImage(foundRoom.images[0]);
    }
  }, [id]);

  return (
    room && (
      <div className="py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32">
        {/* room Details */}

        <div className="flex flex-col md:flex-row gap-3 items-start md:items-center">
          <h1 className="text-3xl md:text-4xl font-playfair">
            {room.hotel.name}{" "}
            <span className="text-sm font-inter">({room.roomType})</span>
          </h1>
          <p className="text-xs font-inter px-3 py-1.5 rounded-full bg-orange-500 text-white">
            20% OFF
          </p>
        </div>

        {/* room rating */}
        <div className="flex items-center gap-3 mt-5">
          <StarRating />
          <p className="ml-2">200+ review</p>
        </div>

        {/* Room Adress */}

        <div className="flex items-center gap-3 mt-5 text-gra">
          <img src={assets.locationIcon} alt="locationIcon" />
          <span>{room.hotel.address}</span>
        </div>

        {/* room images */}
        <div className="flex flex-col md:flex-row mt-6 gap-6">
          <div className="lg:w-1/2 w-full">
            <img
              src={mainImage}
              alt="roomimage"
              className="w-full rounded-xl shadow-lg object-cover"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 lg:w-1/2 w-full">
            {room?.images.length > 1 &&
              room.images.map((image, index) => (
                <img
                  key={index}
                  onClick={() => setManinImage(image)}
                  src={image}
                  alt="Roomimage"
                  className={`w-full rounded-xl shadow-md object-cover cursor-pointer ${mainImage == image && "outline-2 outline-orange-500"}`}
                />
              ))}
          </div>
        </div>

        {/* Room Highlights */}
        <div className=" flex flex-col md:flex-row md:justify-between mt-10">
          <div className="flex flex-col">
            <h1 className="text-3xl md:text-4xl font-playfair">
              Exprience Luxary Like Never Before
            </h1>
            <div className="flex flex-wrap items-center mt-3 mb-6 gap-4">
              {room.amenities.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100"
                >
                  <img
                    src={facilityIcons[item]}
                    alt={item}
                    className="w-5 h-5"
                  />
                  <p className="text-xs">{item}</p>
                </div>
              ))}
            </div>
          </div>
          {/* Room price */}
          <p className="text-2xl font-medium"> Rs.{room.pricePerNight}/Night</p>
        </div>

        {/* Check-in Check_out form */}
        <form className="flex flex-col md:flex-row items-start md:items-center justify-between shadow-2xl p-6 rounded-xl mx-auto mt-16 max-w-6xl">
          <div className="flex  flex-col flex-wrap md:items-center justify-between gap-20 text-gray-500 md:flex-row">
            <div className="flex flex-col">
              <label htmlFor="checkInDate" className="font-medium">
                {" "}
                Check-In
              </label>
              <input
                type="date"
                id="checkInDate"
                placeholder="check-In"
                className="w-full rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none"
                required
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="checkOutDate" className="font-medium">
                {" "}
                Check-Out
              </label>
              <input
                type="date"
                id="checkOutDate"
                placeholder="check-Out"
                className="w-full rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none"
                required
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="guests" className="font-medium">
                {" "}
                Guests
              </label>
              <input
                type="number"
                id="guests"
                placeholder="0"
                className="max-w-20 rounded border border-gray-300 px-2 py-2 mt-1.5 outline-none"
                required
              />
            </div>
          </div>
          <button
            type="Submit"
            className="bg-primary text-white rounded-md max-md:w-full max-md:mt-6 md:px-25 py-3 cursor-pointer"
          >
            Check Availability
          </button>
        </form>

        {/* common spefification */}
        <div className="mt-25 space-y-4">
          {roomCommonData.map((spec, index) => (
            <div key={index}>
              <img src={spec.icon} alt={`${spec.title}`} className="w-6" />
              <div>
                <p className="text-base">{spec.title}</p>
                <p className="text-gray-500">{spec.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className=" max-w-3xl border-y border-gray-300 my-15 py-10 text-gray-500">
          <p className="">
            {" "}
            Guest will be allocated on the ground floor according to the
            availability .Our hotel booking platform focuses on providing
            maximum comfort to guests by offering detailed information about
            rooms, amenities, and services. Each hotel listed on the platform
            ensures well-maintained rooms, clean surroundings, and essential
            facilities such as Wi-Fi, air conditioning, and room service. The
            platform allows users to choose rooms based on their preferences,
            such as room type, view, and price, ensuring a personalized
            experience.
          </p>
        </div>

          {/* hosted by */}
        <div className="flex flex-col items-start gap-4">
          <div className="flex gap-4">
            <img src={room.hotel.owner.image} alt="host" className="h-14 w-14 md:h-18 rounded-full"/>
            <div>
              <p className="text-lg md:text-xl">Hosted by {room.hotel.name}</p>
              <div className="flex items-center mt-1">
                <StarRating/>
                <p className="ml-2">200+ reviews</p>
              </div>
            </div>
          </div>
          <button className="px-6 py-2 mt-4 rounded text-white bg-primary hover:bg-primary-dull transition-all cursor-pointer">Contact Now</button>
        </div>

      </div>
    )
  );
};

export default RoomDetails;
