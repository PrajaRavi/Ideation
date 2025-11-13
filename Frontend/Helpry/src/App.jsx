import React, { createContext, useEffect } from 'react'
import { BrowserRouter,Routes,Route } from "react-router-dom"
import "./App.css"
import Navbar from './Component/Navbar'
import Home from './Component/Home'
import SignupForm from './Component/SignupForm'
import Login from './Component/Login'
import { useState } from 'react'
import Varify from "./Component/VarifyEmail"
import Products from './Component/Products'
import axios from 'axios'
import { AppContext } from './Component/Store'
import PrivateComp from './Component/PrivateComp'
import ErrorPage from './Component/ErrorPage'
import Admin from './Component/Admin'
import UpdateProfile from './Component/UpdateProfile'
// import { GetUser } from '../../../Backend/Controllers/user.controller'
var firstrender=true;
// creating context
function App() {
  let [CurrUserData,setCurrUserData]=useState()
  let [ProfileUpdated,setProfileUpdated]=useState(false)
 let name={ravi:"ravi"}

async function GetUserDatafromDB(){
  let email=JSON.parse(localStorage.getItem('user')).email;

  let {data}=await axios.get(`http://localhost:4500/user/GetUserData/${email}`)
  console.log(data)

  if(data.FirstName){
    // alert(data.FirstName)
    setCurrUserData(data)
    }
  
     
  

}
  async function RefreshToken(){
      //  alert('refresh');   

      let email=JSON.parse(localStorage.getItem('user')).email;
            let {data}=await axios.get(`http://localhost:4500/user/refresh/${email}`,{withCredentials:true}).catch(err=>console.log(err.message))
            console.log(data)
             if(data!=''){
              
             }
        // setuser(data.username)
        
          }
  
 async function GenrateTokenOnComingOnHomePage(){
      let email=JSON.parse(localStorage.getItem('user')).email

      // alert(email)
      if(email!=''){

        try {
          
          let {data}=await axios.post(`http://localhost:4500/user/GenrateTokenOnComingOnHomePage`,{email
    
          })
          console.log(data)
        } catch (error) {
          console.log(error)
        }
        
      }
    }
   

useEffect(()=>{  
  if(firstrender){
   
      firstrender=false
     GenrateTokenOnComingOnHomePage()

      // CollectUserPlaylistData()
      
      
    }
  GetUserDatafromDB();
  let interval=setInterval(() => {
    RefreshToken();
  }, 2000);
  return ()=>{clearInterval(interval)}
},[ProfileUpdated])
 

    
  return (
    <>
    <AppContext.Provider value={{CurrUserData,setCurrUserData,name}}>

<BrowserRouter>
<Navbar CurrUserData={CurrUserData} setCurrUserData={setCurrUserData}  />

<Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/signup" element={<SignupForm/>}/>
        <Route path="/login" element={<Login CurrUserData={CurrUserData} setCurrUserData={setCurrUserData} />}/>
        <Route path="/admin" element={<Admin/>}/>
        <Route path="*" element={<ErrorPage/>}/>

        <Route path="/verifyotp/:email" element={<Varify/>}/>
        <Route  element={<PrivateComp/>}>
        <Route path="/products" element={<Products CurrUserData={CurrUserData}/>}/>
        <Route path="/updateprofile" element={<UpdateProfile setProfileUpdated={setProfileUpdated} CurrUserData={CurrUserData}/>}/>
        {/* <Route path="/Profile" element={<Profile CurrUserData={CurrUserData}/>}/> */}
        </Route>
  

</Routes>
</BrowserRouter>    
    
    </AppContext.Provider>
    </>
  )
}

export default App
