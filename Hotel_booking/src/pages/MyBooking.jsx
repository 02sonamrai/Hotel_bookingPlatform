import React, { useState } from "react";
import Title from "../components/Title";
import { assets, userBookingsDummyData } from "../assets/assets";

const MyBooking = () => {
  const [bookings, setBookings] = useState(userBookingsDummyData);

  return (
    <div className="py-28 md:pb-35 md:pt-32 px-4 md:px-16 lg:px-24 xl:px-32">
      
      {/* Title */}
      <Title
        title="My Bookings"
        subTitle="Easily manage your past, current, and upcoming hotel reservations in one place. Plan your trips seamlessly with just a few clicks."
        align="left"
      />

      <div className="mt-8 max-w-6xl w-full text-gray-600">

        {/* Header */}
        <div className="hidden md:grid md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 font-semibold py-3 text-base">
          <div>Hotels</div>
          <div>Date & Timings</div>
          <div>Payment</div>
        </div>

        {/* Booking List */}
        {bookings.map((booking) => (
          <div
            key={booking._id}
            className="grid grid-cols-1 md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 py-6 first:border-t"
          >
            
            {/* Hotel Details */}
            <div className="flex flex-col md:flex-row gap-3">
              <img
                src={booking.room.images[0]}
                alt="hotel"
                className="w-full md:w-44 h-28 md:h-32 rounded-lg shadow object-cover"
              />

              <div className="flex flex-col gap-2">
                <p className="font-playfair text-xl md:text-2xl">
                  {booking.hotel.name}
                  <span className="text-sm font-inter text-gray-500">
                    {" "}({booking.room.roomType})
                  </span>
                </p>

                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <img src={assets.locationIcon} alt="" className="w-4" />
                  <span>{booking.hotel.address}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <img src={assets.guestsIcon} alt="" className="w-4" />
                  <span>Guests: {booking.guests}</span>
                </div>

                <p className="text-base font-semibold">
                  Total: ₹{booking.totalPrice}
                </p>
              </div>
            </div>

            {/* Date & Time */}
            <div className="flex flex-row md:items-center md:gap-12 gap-8 mt-4 md:mt-0">
              <div>
                <p className="font-medium">Check-In:</p>
                <p className="text-gray-500 text-sm">
                  {new Date(booking.checkInDate).toDateString()}
                </p>
              </div>

              <div>
                <p className="font-medium">Check-Out:</p>
                <p className="text-gray-500 text-sm">
                  {new Date(booking.checkOutDate).toDateString()}
                </p>
              </div>
            </div>

            {/* Payment */}
            <div className="flex flex-col items-start justify-center mt-4 md:mt-0">
              <div className="flex items-center gap-2">
                <div
                  className={`h-3 w-3 rounded-full ${
                    booking.isPaid ? "bg-green-500" : "bg-red-500"
                  }`}
                ></div>

                <p
                  className={`text-sm font-medium ${
                    booking.isPaid ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {booking.isPaid ? "Paid" : "Unpaid"}
                </p>
              </div>

              {booking.isPaid ? null : (
                <button className="px-4 py-2 mt-3 text-xs border border-gray-400 rounded-full hover:bg-gray-100 transition-all">
                  Pay Now
                </button>
              )}
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBooking;