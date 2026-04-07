import axios from 'axios';
import React, { createContext,  useEffect, useState } from 'react'
export const Authcontext = createContext()


const Authcontextprovider = ({children}) => {

  const [token , setToken] = useState(null);
  const [isloding , setIsloding] = useState(localStorage.getItem('token') !== null);
  const [userData , setUserData] = useState(null)

  
  useEffect(function(){

    if(localStorage.getItem('token') !== null){
      setToken(localStorage.getItem('token'))
    }

  }, []); 
  




  function logOuyt(){
    setToken(null)
    localStorage.removeItem('token')
  }

  function saveToken(token){
    setToken(token)
  }
   

  const getAllpostsProfile = () => {
    return axios.get(
      "https://route-posts.routemisr.com/users/profile-data",
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      }
    ).then((res) => {
      console.log(res.data.data);
      setUserData(res.data.data.user);
      setIsloding(false)

    }).catch((err) => {
      console.log(err);
    }) 
  }


useEffect(() => {
   isloding&& getAllpostsProfile()
}, [isloding])



  return (
    <Authcontext.Provider value={{token , saveToken , logOuyt , isloding , userData}}>

      {children}
    </Authcontext.Provider>
  )
}

export default Authcontextprovider
