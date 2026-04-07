import React from 'react'
import Navbarhome from './Navbarhome'
import { Outlet } from 'react-router-dom'
import { Latestlift } from './forcomp/Latestlift/Latestlift '

const Home = () => {


  
  return (
    <div className="grid grid-cols-12 gap-6 px-4 pt-10 max-w-[95%] mx-auto">

      {/* Left Sidebar - ثابت */}
      <div className="col-span-12 md:col-span-3 lg:col-span-2">
        <div className="sticky top-4 ">
          <Navbarhome />
        </div>
      </div>

      {/* Middle Content - Scrollable */}
      <div className="col-span-12 md:col-span-6 lg:col-span-7  overflow-y-auto p-1">
        <Outlet />
        
      </div>

      {/* Right Sidebar - Scrollable عند الحاجة */}
      <div className="col-span-12 md:col-span-3 lg:col-span-3 overflow-y-auto">
        <div>
         <Latestlift/>
        </div>
      </div>

    </div>
  )
}

export default Home