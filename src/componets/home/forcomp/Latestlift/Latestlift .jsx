import React, {} from "react";

export const Latestlift = () => {




 

 

  return (
    <div className=" w-full mx-auto">
<div className="max-w-md bg-white rounded-2xl border p-2 shadow-md shadow-blue-950/30 sm:p-2">

<div className="flex justify-between ">
          <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-900 dark:text-blue-950">
            <i className="fa-solid fa-user-group"></i> Suggested Friends
          </h3>
        </div>

        <div >
          <p className="text-blue-950">0</p>
        </div>
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="Search customer..."
          className="w-full mb-4 p-2 border rounded-lg dark:bg-gray-700 dark:text-white"
          
        />

        <div className="flow-root  border-2 border-b-blue-950 p-2 rounded-lg">
          <ul className="divide-y divide-gray-200 dark:divide-gray-700">

           
              <li  className="py-3 sm:py-4">
                <div className="flex items-center space-x-4">

                  <img
                    className="w-8 h-8 rounded-full"
                    src="https://picsum.photos/id/1027/150/150"
                    
                  />

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-900 dark:text-blue-950">
                      mohamed
                    </p>

                    <p className="text-sm text-gray-900">
                      mohamed.com
                    </p>
                      <div className="flex gap-2">
                        <span className="bg-blue-950/10 px-2   rounded-full text-xs">
                          <span>0</span> followers
                        </span>
                        <span className="bg-blue-950/5 px-2  rounded-full text-xs">
                        <span>0</span> mutual
                        </span>
                      </div>
                  </div>


                  <button 
                  
                   className="text-sm font-semibold text-gray-900 cursor-pointer">
                    <i className="fa-solid fa-user-plus"></i> Follow
                  </button>

                </div>
              </li>
            

          </ul>
        </div>

      </div>
    </div>
  );
};

export default Latestlift;