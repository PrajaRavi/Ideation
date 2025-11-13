import React, { useRef, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios"
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';

import "../App.css"
const SignupForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",

  });
  let [adharimg,setadharimg]=useState("");
  let formdata1=new FormData();
  const {t}=useTranslation();
  const navigate=useNavigate();

let signupbtn=useRef();
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit =async (e) => {
    e.preventDefault()
    if(String(formData.FirstName).length<4){
      alert('FirstName is too short')
      
    }
    else if(String(formData.LastName).length<4){
      alert('LastName is too short')

    }
    else if(String(formData.password).length<6){
      alert("password is too short")
    }
    else if(String(formData.contact).length!=10){
      alert("Enter valid contact")
    }
    else if(String(formData.pincode).length!=6){
      alert("Enter valid pincode")
    }
    else{
      formdata1.append("aadhar",adharimg)
      formdata1.append("FirstName", formData.FirstName)
      formdata1.append("LastName", formData.LastName)
        formdata1.append("email", formData.email)
        formdata1.append("password",formData.password)
        formdata1.append("contact",formData.contact)
        formdata1.append("Profession",formData.Profession)
        formdata1.append("locality",formData.locality)
        formdata1.append("pincode",formData.pincode)
        formdata1.append("landmark",formData.landmark)
        formdata1.append("aadhar",formdata1)


      signupbtn.current.innerText='Sending....'
      axios.defaults.withCredentials=true;
      let {data}=await  axios.post(`http://localhost:4500/user/SignUp`,formdata1)
      
      if( data.msg=='Sign Up Successfully'){
        toast.success(t('signupsuccessfully'))
        setTimeout(()=>{
          
          toast.success('OTP for email verificaion is send to your email')
        },2000)
        // navigate('/Login')
        navigate(`/verifyotp/${formData.email}`)
         }
      if(data.msg=="User already exist"){
        navigate('/Login')
        toast.warning(t('alreadysignup'))
        }
      if(data.success==false){
        toast.error(data.msg)
        signupbtn.current.innerText='Submit'
      }
// console.log(formData)
    }
    };

  return (
    <div className="flex items-center   justify-center w-full z-30  relative top-[60px] p-4">
      <div className="md:w-[80%] sm:w-[90%] w-[96%]  flex flex-col items-center justify-center   rounded-2xl   p-8">

        <form encType="multipart/form-data" id="signup" onSubmit={handleSubmit} className="relative bg-transparent lg:w-[60%] md:w-[80%] w-[92%]   flex items-center flex-col justify-center gap-5 ">
        <h2 className="text-3xl font-bold text-center text-[#668922] mb-6">
          Create Your Account
        </h2>
          <input type="text" onChange={handleChange} className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" name="FirstName" id="FirstName" placeholder="FirstName..." required />
          <input type="text" onChange={handleChange} className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" name="LastName" id="LastName" required placeholder="Lastname..." />
          <input type="email"onChange={handleChange} className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" name="email" id="email" placeholder="email..." required />
          <input type="password"onChange={handleChange} className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" name="password" id="password" placeholder="password.." required />
          <input type="number" onChange={handleChange} className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" name="contact" id="contact" placeholder="contact.." required />
          <select  name="Profession"  onChange={handleChange} className="bg-transparent border  border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" id="Profession">
            <option value="Customer" className="text-black">Customer</option>
            <option value="Carpenter" className="text-black">Carpenter</option>
            <option value="Plumber" className="text-black">Plumber</option>
            <option value="Household worker" className="text-black">Houlsehold worker</option>
            <option value="Electrician" className="text-black">Electrician</option>
            <option value="Packers & Movers" className="text-black">Packers & Movers</option>

            

          </select>
          <input type="text" onChange={handleChange} className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" name="locality" id="locality" placeholder="(chawl name or building name).." required />
          <input type="number" onChange={handleChange} className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" name="pincode" id="pincode" required placeholder="pincode..." />
          <input type="text"onChange={handleChange} className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" name="landmark" id="landmark" placeholder="landmark..." required />
          {/* <label className="text-[#668922]" htmlFor="Adhar">Upload you adhar</label> */}
          {/* <input type="file" name="aadhar" onChange={(e)=>setadharimg(e.target.files[0])} id ="Adhar" className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" required />
           */}
          {/* <span className="absolute right-0 bottom-20">Language</span> */}
          {/* Submit Button */}
          <button ref={signupbtn}
            type="submit"
            className="w-[90%] text-white hover:bg-[#486018] transition duration-300 bg-[#5e7e1e] py-2 rounded-lg font-semibold shadow-md"
          >
            Sign Up
          </button>
        </form>

      </div>
    </div>
  );
};

export default SignupForm;
