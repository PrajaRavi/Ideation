import React, { Profiler, useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios"
import { useTranslation } from 'react-i18next';
import { Link, Navigate, useNavigate } from 'react-router-dom';

import "../App.css"
const UpdateProfile = ({CurrUserData,setProfileUpdated}) => {
   let [adharimg,setadharimg]=useState("");
  let formdata1=new FormData();
  const {t}=useTranslation();
  const navigate=useNavigate();
let [FirstName,setFirstName]=useState(CurrUserData?.FirstName)
let [LastName,setLastName]=useState(CurrUserData?.LastName)
let [email,setemail]=useState(CurrUserData?.email)
let [contact,setcontact]=useState(CurrUserData?.contact)
let [Profession,setProfession]=useState(CurrUserData?.Profession)
let [locality,setlocality]=useState(CurrUserData?.locality)
let [pincode,setpincode]=useState(CurrUserData?.pincode)
let [landmark,setlandmark]=useState(CurrUserData?.landmark)


let signupbtn=useRef();
  
  const handleSubmit =async (e) => {
    e.preventDefault()
    if(String(FirstName).length<4){
      alert('FirstName is too short')
      
    }
    else if(String(LastName).length<4){
      alert('LastName is too short')

    }
    else if(String(contact).length!=10){
      alert("Enter valid contact")
    }
    else if(String(pincode).length!=6){
      alert("Enter valid pincode")
    }
    else{
    
      localStorage.setItem("user",JSON.stringify({FirstName,LastName,email,contact,userid:CurrUserData._id,isvarified:CurrUserData.isAccountVerified,language:CurrUserData.language,Profile:CurrUserData.Profile,pincode,locality,landmark,Profession}))
      axios.defaults.withCredentials=true;
      let {data}=await  axios.post(`http://localhost:4500/user/updateuser/${JSON.parse(localStorage.getItem("user")).userid}`,{FirstName,LastName,email,contact,Profession,locality,pincode,landmark})
      if(data.success=true){
        setProfileUpdated(true)
        toast.success("updated successfully")
        navigate("/")
       
      }
      else{
        toast.error(data.msg)
      }
       }
    };
    useEffect(()=>{
    },[])

  return (
    <div className="flex items-center   justify-center w-full z-30  relative top-[60px] p-4">
      <div className="md:w-[80%] sm:w-[90%] w-[96%]  flex flex-col items-center justify-center   rounded-2xl   p-8">

        <form encType="multipart/form-data" id="signup" onSubmit={handleSubmit} className="relative bg-transparent lg:w-[60%] md:w-[80%] w-[92%]   flex items-center flex-col justify-center gap-5 ">
        <h2 className="text-3xl font-bold text-center text-[#668922] mb-6">
          Update Profile
        </h2>
          <input type="text" value={FirstName} onChange={(e)=>{setFirstName(e.target.value)}} className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" name="FirstName" id="FirstName" placeholder="FirstName..." required />
          <input type="text" value={LastName} onChange={(e)=>{setLastName(e.target.value)}}  className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" name="LastName" id="LastName" required placeholder="Lastname..." />
          <input type="email" value={email} onChange={(e)=>{setemail(e.target.value)}} className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" name="email" id="email" placeholder="email..." required />
          {/* <input type="password"defaultValue={JSON.parse(localStorage.getItem("user").FirstName)} onChange={handleChange} className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" name="password" id="password" placeholder="password.." required /> */}
          <input type="number" value={contact} onChange={(e)=>{setcontact(e.target.value)}} className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" name="contact" id="contact" placeholder="contact.." required />
          <select   name="Profession"  value={Profession} onChange={(e)=>{setProfession(e.target.value)}} className="bg-transparent border  border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" id="Profession">
            <option defaultValue="Customer" className="text-black">Customer</option>
            <option defaultValue="Carpenter" className="text-black">Carpenter</option>
            <option defaultValue="Plumber" className="text-black">Plumber</option>
            <option defaultValue="Household worker" className="text-black">Houlsehold worker</option>
            <option defaultValue="Electrician" className="text-black">Electrician</option>
            <option defaultValue="Packers & Movers" className="text-black">Packers & Movers</option>

            

          </select>
          <input type="text" value={locality} onChange={(e)=>{setlocality(e.target.value)}}  className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" name="locality" id="locality" placeholder="(chawl name or building name).." required />
          <input type="number" value={pincode} onChange={(e)=>{setpincode(e.target.value)}} className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" name="pincode" id="pincode" required placeholder="pincode..." />
          <input type="text"value={landmark} onChange={(e)=>{setlandmark(e.target.value)}}  className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" name="landmark" id="landmark" placeholder="landmark..." required />
          {/* <label className="text-[#668922]" htmlFor="Adhar">Upload you adhar</label> */}
          {/* <input type="file" name="aadhar" onChange={(e)=>setadharimg(e.target.files[0])} id ="Adhar" className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" required />
           */}
          {/* <span className="absolute right-0 bottom-20">Language</span> */}
          {/* Submit Button */}
          <button ref={signupbtn}
            type="submit"
            className="w-[90%] text-white hover:bg-[#486018] transition duration-300 bg-[#5e7e1e] py-2 rounded-lg font-semibold shadow-md"
          >
            Update
          </button>
        </form>

      </div>
    </div>
  );
};

export default UpdateProfile;
