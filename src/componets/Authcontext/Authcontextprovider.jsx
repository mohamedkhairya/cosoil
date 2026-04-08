import axios from 'axios';
import { jwtDecode } from 'jwt-decode';import React, { createContext,  useEffect, useState } from 'react'
export const Authcontext = createContext()


const Authcontextprovider = ({children}) => {

  const [token , setToken] = useState(null);
  const [isloding , setIsloding] = useState(localStorage.getItem('token') !== null);
  const [userData , setUserData] = useState(null)
  const [userid , setUserid] = useState(null)

  
  useEffect(function(){

    if(localStorage.getItem('token') ){
      setToken(localStorage.getItem('token'))
    }

  }, []); 
  




useEffect(() => {
    if(localStorage.getItem('token') !== null){
      const {user} = jwtDecode(localStorage.getItem('token'))
      console.log(user, "userdata from authcontext");
      setUserid(user)
    }
} , [token])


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
    <Authcontext.Provider value={{token , saveToken , logOuyt , isloding , userData , userid}}>

      {children}
    </Authcontext.Provider>
  )
}

export default Authcontextprovider
