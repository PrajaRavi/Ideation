import React, { useContext, useEffect, useRef, useState, useTransition } from "react";
import { Menu, X } from "lucide-react";
import "../App.css"
import { AppContext } from "./Store";
import { FaCamera } from "react-icons/fa";
import {ImCross} from "react-icons/im"
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
var links;
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const {name,CurrUserData,setCurrUserData}=useContext(AppContext)
 let [namelogo,setnamelogo]=useState("")
 let myimg=useRef();
//  let [CurrUserData,setCurrUserData,]=useState()

 let inputfile=useRef();
let [UserProfile,setUserProfile]=useState("")
    let [ShowProfile,setShowProfile]=useState(false)
  const navigate=useNavigate();
//  if(IsLogin==true){

//     links = [
//      { name: "Home", href: "/" },
//      { name: "Help", href: "#help" },
//      { name: "Admin", href: "/Admin" },
//      { name: "Helper-Admin", href: "/Helper-admin" },
     
//     ];
//   }
//   else{
//     links = [
//      { name: "Home", href: "/" },
//      { name: "Help", href: "/help" },
//      { name: "Signup", href: "/signup" },
//      { name: "Login", href: "/login" },
     
//     ]
//   }

  async function HadleLogout(){
    window.location.reload();
    localStorage.removeItem("user")
    navigate("/login")
    toast.success("logout successfully")
    
  }
  async function CreateNameLogo(){
   let FirstName=JSON.parse(localStorage.getItem("user"))?.FirstName;
   let lastname=JSON.parse(localStorage.getItem("user"))?.LastName;
   let f1=String(FirstName)[0];
   let l1=String(lastname)[0];
   setCurrUserData(JSON.parse(localStorage.getItem("user")))
   setnamelogo(f1+l1);
   setUserProfile(JSON.parse(localStorage.getItem("user"))?.Profile)
   }
  useEffect(()=>{
    console.log(CurrUserData)
    // GetUserData();
    // console.log(CurrUserData)
    // alert(CurrUserData)
CreateNameLogo();

  },[])

  return (
    <>
    <header className="w-full h-[60px]    fixed top-3 flex items-start justify-center z-40 ">

    <nav className="text-[#668922] relative  lg:w-[80%]  Polymorphism sm:w-[90%] w-[96%] max-w-[1300px]  ">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-[#668922]"></h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6  items-center gap-5">
          <ul className="flex items-center justify-center gap-5">
          <li><Link to={'/'} >Home</Link></li>
          {JSON.parse(localStorage.getItem("user"))?.email?<li><Link to={'/products'}>Worker</Link></li>:null}
          <li><a href="#help">Help</a></li>
          {!JSON.parse(localStorage.getItem("user"))?.email?<li><Link to={'/signup'}>signup</Link></li>:null}
          {!JSON.parse(localStorage.getItem("user"))?.email?<li><Link to={'/login'}>login</Link></li>:null}
          {CurrUserData?.IsAdmin?<li><Link to={'/Admin'}>Admin</Link></li>:null}
          {CurrUserData?.IsTechnisian?<li><Link to={'/Helper-Admin'}>User-Admin</Link></li>:null}
          <li></li>
          </ul>
          {/* {links.map((link) => (
            
            <a
              key={link.name}
              href={link.href}
              className={"hover:text-blue-400 transition-colors"}
            >
              {link.name}
            </a>

          ))} */}
          {UserProfile!="" && JSON.parse(localStorage.getItem("user"))?.email?

            <buttton onClick={()=>{setShowProfile(true)}} ><img ref={myimg} src={UserProfile?.includes("blob")?UserProfile:`http://localhost:4500/${UserProfile}`} alt="logo" className="w-[40px] h-[40px] rounded-full border-2 border-[#668922]" /></buttton>
          :
          <span onClick={()=>{setShowProfile(true)}} className={JSON.parse(localStorage.getItem("user"))?.email?"w-[40px] cursor-pointer flex items-center justify-center font-bold text-xl h-[40px] bg-[#668922] text-white rounded-full":'hidden'}>{namelogo}</span>
          }
        </div>

        {/* Mobile Menu Icon */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden focus:outline-none"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-[#8dac4f] flex flex-col space-y-3 px-6 py-4">
           <ul className="flex flex-col text-white items-center justify-center gap-5">
           {UserProfile!="" && JSON.parse(localStorage.getItem("user"))?.email?

            <buttton onClick={()=>{setShowProfile(true)
              setOpen(false)
            }} ><img ref={myimg} src={UserProfile?.includes("blob")?UserProfile:`http://localhost:4500/${UserProfile}`} alt="logo" className="w-[100px] h-[100px] rounded-full border-2 border-[#668922]" /></buttton>
          :
          <span onClick={()=>{setShowProfile(true)
            setOpen(false)
          }} className={JSON.parse(localStorage.getItem("user"))?.email?"w-[100px] cursor-pointer flex items-center justify-center font-bold text-xl h-[100px] bg-[#668922] text-white rounded-full":'hidden'}>{namelogo}</span>
          }
          <li onClick={()=>{
            setOpen(false)
          }}><Link to={'/'} >Home</Link></li>
          {JSON.parse(localStorage.getItem("user"))?.email?<li onClick={()=>{
            setOpen(false)

          }}><Link to={'/products'}>Worker</Link></li>:null}
          <li onClick={()=>{
            setOpen(false)

          }}><a href="#help">Help</a></li>
          {!JSON.parse(localStorage.getItem("user"))?.email?<li onClick={()=>{
            setOpen(false)

          }}><Link to={'/signup'}>signup</Link></li>:null}
          {!JSON.parse(localStorage.getItem("user"))?.email?<li onClick={()=>{
            setOpen(false)

          }}><Link to={'/login'}>login</Link></li>:null}
          {CurrUserData?.IsAdmin?<li onClick={()=>{
            setOpen(false)

          }}><Link to={'/Admin'}>Admin</Link></li>:null}
          {CurrUserData?.IsTechnisian?<li onClick={()=>{
            setOpen(false)

          }}><Link to={'/Helper-Admin'}>User-Admin</Link></li>:null}
          </ul>
        </div>
      )}

    {ShowProfile?<div className="profile-page fixed right-0 max-w-[400px] h-[300px]  min-w-[320px] rounded-md">
      <div className=" bg-white relative profile-card shadow-2xl rounded-xl  p-6 w-full max-w-sm text-center">
 {JSON.parse(localStorage.getItem("user")).isvarified
==false?<span className="absolute left-1 bg-[#e5f6c4] rounded-md not-vari  to-0%">not varified</span>:null}
        {/* Profile Image */}
        <div className="flex relative  justify-center mb-4">
          {UserProfile!=""?<img
          ref={myimg}
            src={UserProfile.includes("blob")?UserProfile:`http://localhost:4500/${UserProfile}`}
            alt="Profile"
            className="w-28 h-28 rounded-full border-4 border-[#668922] object-cover"
          />:<span className="w-23 flex items-center justify-center font-bold text-xl h-23 object-cover bg-[#668922] text-white rounded-full">{namelogo}</span>
         }
         <button onClick={()=>{setShowProfile(false)}} className="absolute right-0 top-0 text-[#668922]"><ImCross /></button>
         <label htmlFor="Profile"  className="text-3xl absolute text-black bottom-0 right-[90px]"><FaCamera/></label>
         <input ref={inputfile} onChange={async (e)=>{
          setUserProfile(URL.createObjectURL(inputfile.current.files[0]))
           e.preventDefault();
    let formdata=new FormData();
    
  formdata.append("Profile",inputfile.current.files[0])
myimg.current.src=URL.createObjectURL(inputfile.current.files[0])
setUserProfile(URL.createObjectURL(inputfile.current.files[0]))
// DPRef.current.src=URL.createObjectURL(inputfile.current.files[0])
let {data}=await axios.post(`http://localhost:4500/SearchApiForAddDP/${JSON.parse(localStorage.getItem('user')).email}`,formdata)
console.log(data)
// 
         }} type="file" name="Profile" id="Profile" className="hidden" />
        </div>

        {/* Username */}
        <h2 className="text-xl font-semibold text-gray-800 mb-1">
         { CurrUserData?.FirstName}
        </h2>

        {/* Email */}
         
        <p className="text-gray-500 mb-6">{ CurrUserData?.email}</p>

        {/* Buttons */}
        <div className=" flex flex-col gap-4">
         <button onClick={()=>{
          setOpen(false)
         }} className="w-full bg-[#668922] hover:bg-[#668922] text-white cursor-pointer  rounded-xl font-medium transition"> <Link to={'/updateprofile'} >
            Update Profile
          </Link></button>
          <button onClick={HadleLogout} className="w-full bg-red-600 hover:bg-red-700 py-2 text-white rounded-xl font-medium transition">
            Logout
          </button>
      </div>
    </div>
    </div>:null}
    </nav>
    </header>
    </>

  );
};

export default Navbar;
