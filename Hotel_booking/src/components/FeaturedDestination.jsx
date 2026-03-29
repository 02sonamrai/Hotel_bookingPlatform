import React from 'react'
import { roomsDummyData } from '../assets/assets'
import HotelCard from './HotelCard'
import Title from './Title'
import { useNavigate } from 'react-router-dom'


const FeaturedDestination=()=> {
    const navigate=useNavigate();
  return (
      <div className=' flex flex-col  items-center px-6 md:px-16 lg:px-24 bg-slate-100 py-20'>
        <Title title="Featured Destination" subTitle="Discovered our hand picked selection of exceptional properties around the world,offering unparalleled luxury and and unforgetable expriences." />
      <div className='flex flex-wrap items-center justify-center gap-6 mt-23'>
        {
            roomsDummyData.slice(0,4).map((room,index)=>(
                <HotelCard key={room.id} room={room}index={index}/>
            ))
        }
      </div>

      <button className='my-15 py-2 px-4 text-sm rounded bg-white font-medium border border-gray-300 hover:bg-gray-100 transition-all cursor-pointer' onClick={()=>{navigate('/rooms');scrollTo(0,0)}}>View All Destinations</button>
    </div>
  )
}

export default FeaturedDestination
