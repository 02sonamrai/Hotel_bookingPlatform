import React, { useState } from 'react'
import Title from '../../components/Title'
import { assets, dashboardDummyData } from '../../assets/assets'

const Dashboard = () => {
    const[DashboardData,setDashboardData]=useState(dashboardDummyData)
  return (
    <div className=' '>
      <Title align='left' title="Dashboard" subTitle="Monitor your room listings,tracks booking and analyze revenue-all in one place.stay updated with real-time insights to ensure smooth operations."/>

      <div className='flex gap-4 my-8'>
        {/* .....Total Booking....... */}
        <div className=' flex gap-5 bg-indigo-200 border border-primary/10 px-5  pr-8'>
        <img src={assets.totalBookingIcon} alt="totalBookingIcon" className='max-sm:hidden h-10'/>
        <div className='text-lg  text-blue-900'>
            <p>Total Boking</p>
            <p>{DashboardData.totalBookings}</p>
        </div>
        </div>
        {/* .....Total Revenue....... */}
         <div className=' flex gap-5 bg-indigo-200 border border-primary/10 px-5  pr-8'>
        <img src={assets.totalRevenueIcon} alt="totalBookingIcon" className='max-sm:hidden h-10'/>
        <div className='text-lg  text-blue-900'>
            <p >Total Revenue</p>
            <p>Rs.{DashboardData.totalRevenue}</p>
        </div>
        </div>
      </div>

      {/* ....Recent Booking... */}
      <h2 className='text-xl text-blue-900 font-medium mb-5'>Recent Bookings</h2>
      <div className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-scroll'>
        <table className='w-full'>
            <thead className='bg-gray-50'>
            <tr>
                <th className='py-3 px-4 text-gray-800 font-medium'>User name</th>
                <th className='py-3 px-4 text-gray-800 font-medium max-sm:hidden'>Room name</th>
                <th className='py-3 px-4 text-gray-800 font-medium text-center'>Total Amount</th>
                <th className='py-3 px-4 text-gray-800 font-medium text-center'>Payment Status</th>
            </tr>
            </thead>

        <tbody className='text-sm'>
            {DashboardData.bookings.map((item,index)=>(
                <tr key={index}>
                    <td className='py-3 px-4 text-gray-700 border-t border-gray-300 '>{item.user.username}</td>
                    <td className='py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden'>{item.room.roomType}</td>

                    <td className='py-3 px-4 text-gray-700 border-t border-gray-300 text-center'>Rs.{item.totalPrice}</td>

                    <td className='py-3 px-4 border-t border-gray-300 flex'>
                    <button className={`py-1 px-3 text-sm rounded-full mx-a ${item.isPaid ? "bg-green-200 text-green-600" : "bg-amber-200 text-yellow-600"}`} >
                        {item.isPaid ? 'completed':"pending"}
                    </button>
                    </td>
                </tr>
            ))

            }

        </tbody>


        </table>

      </div>

    </div>
  )
}

export default Dashboard

