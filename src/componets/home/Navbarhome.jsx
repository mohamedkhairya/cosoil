import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

const Navbarhome = () => {
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      if (currentScroll > lastScroll && currentScroll > 50) {
        // النزول → أخفي الناف بار
        setShowNavbar(false);
      } else {
        // الصعود → أظهر الناف بار
        setShowNavbar(true);
      }
      setLastScroll(currentScroll);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  return (
    <>
      {/* Navbar للموبايل مع حركة */}
      <div
        className={`fixed top-16 left-1/2 -translate-x-1/2 w-[90%] bg-white border-b shadow-md z-50 rounded-xl md:hidden transition-all duration-300 ${
          showNavbar ? "translate-y-0 opacity-100" : "-translate-y-20 opacity-0"
        }`}
      >
        <div className="grid grid-cols-2 gap-2 p-2">
          <NavLink
            to="/home/feed"
            className={({ isActive }) =>
              `flex items-center justify-center gap-2 p-2 font-bold rounded-xl ${
                isActive ? "bg-blue-400/10 text-blue-950 shadow-md" : "text-gray-500 hover:bg-gray-100"
              }`
            }
          >
            <i className="fa-solid fa-crosshairs"></i> Feed
          </NavLink>

          <NavLink
            to="/home/mypost"
            className={({ isActive }) =>
              `flex items-center justify-center gap-2 p-2 font-bold rounded-xl ${
                isActive ? "bg-blue-400/10 text-blue-950 shadow-md" : "text-gray-500 hover:bg-gray-100"
              }`
            }
          >
            <i className="fa-solid fa-bahai"></i> My Post
          </NavLink>

          <NavLink
            to="/home/community"
            className={({ isActive }) =>
              `flex items-center justify-center gap-2 p-2 font-bold rounded-xl ${
                isActive ? "bg-blue-400/10 text-blue-950 shadow-md" : "text-gray-500 hover:bg-gray-100"
              }`
            }
          >
            <i className="fa-solid fa-earth-europe"></i> Community
          </NavLink>

          <NavLink
            to="/home/sevd"
            className={({ isActive }) =>
              `flex items-center justify-center gap-2 p-2 font-bold rounded-xl ${
                isActive ? "bg-blue-400/10 text-blue-950 shadow-md" : "text-gray-500 hover:bg-gray-100"
              }`
            }
          >
            <i className="fa-regular fa-bookmark"></i> Sevd
          </NavLink>
        </div>
      </div>

      {/* Navbar للديسكتوب ثابت كما هو */}
      <div className="container hidden md:block">
        <div className="row">
          <div className="col-md-4 bg-white border border-gray-300 shadow-lg rounded-2xl p-4 fixed top-28 w-53">
            <h1 className="mb-2">
              <NavLink
                to="/home/feed"
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-xl p-2 font-bold ${
                    isActive ? "bg-blue-400/10 text-blue-950 shadow-md" : "text-gray-500 hover:bg-gray-100"
                  }`
                }
              >
                <i className="fa-solid fa-crosshairs"></i> Feed
              </NavLink>
            </h1>

            <h1 className="mb-2">
              <NavLink
                to="/home/mypost"
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-xl p-2 font-bold ${
                    isActive ? "bg-blue-400/10 text-blue-950 shadow-md" : "text-gray-500 hover:bg-gray-100"
                  }`
                }
              >
                <i className="fa-solid fa-bahai"></i> My Post
              </NavLink>
            </h1>

            <h1 className="mb-2">
              <NavLink
                to="/home/community"
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-xl p-2 font-bold ${
                    isActive ? "bg-blue-400/10 text-blue-950 shadow-md" : "text-gray-500 hover:bg-gray-100"
                  }`
                }
              >
                <i className="fa-solid fa-earth-europe"></i> Community
              </NavLink>
            </h1>

            <h1>
              <NavLink
                to="/home/sevd"
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-xl p-2 font-bold ${
                    isActive ? "bg-blue-400/10 text-blue-950 shadow-md" : "text-gray-500 hover:bg-gray-100"
                  }`
                }
              >
                <i className="fa-regular fa-bookmark"></i> Sevd
              </NavLink>
            </h1>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbarhome;