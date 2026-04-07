import React from "react";
import Login from "./componets/Logine/Login";
import Register from "./componets/Register/Register";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./componets/Layout/Layout";
import Home from "./componets/home/Home";
import { Navbar } from "./componets/Navbar/Navbar";
import Notifications from "./componets/Notifications/Notifications";
import { Toaster } from "react-hot-toast";
import Protecde from "./componets/Routeprotecde/protecde";

import Community from "./componets/home/forcomp/Community/Community";
import Sevd from "./componets/home/forcomp/Sevd/Sevd";
import Setting from "./componets/Setting/Setting";
import Feed from "./componets/home/forcomp/feed/Feed";
import Mypost from "./componets/home/forcomp/Mypost/Mypost";
import Suggestions from "./componets/suggestions/Suggestions";
import {QueryClientProvider} from '@tanstack/react-query'
import { QueryClient } from './../node_modules/@tanstack/query-core/src/queryClient';
import Postdetails from "./componets/Postdetails/Postdetails";
import Authcontextprovider from "./componets/Authcontext/Authcontextprovider";
import Profile from './componets/Profile/Profile';

const App = () => {
  const router = createBrowserRouter([
  // 🔹 صفحات بدون Navbar
  {
    path: "/",
    element: <Layout />, // Layout عادي فيه Outlet بس
    children: [
      {
        index: true,
        element: <Login />,
      },
      {
        path: "login",
        element: <Login />,
      },
    ],
  },

  // 🔹 صفحات فيها Navbar (محمية)
  {
    path: "/",
    element: (
      <Protecde>
        <Navbar />
      </Protecde>
    ),
    
    children: [
      {
        path: "home",
        element: <Home />,
        children: [
          { index: true, element: <Feed /> },
          { path: "feed", element: <Feed /> },
          { path: "mypost", element: <Mypost /> },
          { path: "community", element: <Community /> },
          { path: "sevd", element: <Sevd /> },
        ],
      },
      { path: "profile", element: <Profile /> },
      { path: "notifications", element: <Notifications /> },
      { path: "postdetails/:id", element: <Postdetails /> },
        {path : "setting" , element: <Setting/>},

    ],
  },

  {path : "suggestions" , element: <Suggestions/>}
]);




    const cilent = new QueryClient()


  return (


    <>

   
      
      <Authcontextprovider>
        <QueryClientProvider client={cilent}> 

        <Toaster />
        <RouterProvider router={router} />

        </QueryClientProvider>
      </Authcontextprovider>
    </>
  );
};

export default App;
