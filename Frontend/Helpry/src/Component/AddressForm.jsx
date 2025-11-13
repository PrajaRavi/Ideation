import React, { useRef, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios"
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';

import "../App.css"
const SignupForm = () => {
  const [formData, setFormData] = useState({
    

  });
  const {t}=useTranslation();
  const navigate=useNavigate();

let signupbtn=useRef();
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 
  return (
    <div className="flex items-center border-3  justify-center min-h-screen w-full z-50  p-4">
      <div className="md:w-[80%] sm:w-[90%] w-[96%]  flex flex-col items-center justify-center h-full  rounded-2xl   p-8">

        <form id="signup"  className="relative bg-transparent lg:w-[60%] md:w-[80%] w-[92%]   flex items-center flex-col justify-center gap-5 ">
        <h2 className="text-3xl font-bold text-center text-[#668922] mb-6">
          Your Address
        </h2>
          <input type="text" onChange={handleChange} className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" name="locality" id="locality" placeholder="(chawl name or building name).." required />
          <input type="number" onChange={handleChange} className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" name="pincode" id="pincode" required placeholder="pincode..." />
          <input type="text"onChange={handleChange} className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" name="landmark" id="landmark" placeholder="landmark..." required />
          
            

          <button ref={signupbtn}
            type="submit"
            className="w-[90%] text-white hover:bg-[#486018] transition duration-300 bg-[#5e7e1e] py-2 rounded-lg font-semibold shadow-md"
          >
            Submit
          </button>
        </form>

      </div>
    </div>
  );
};

export default SignupForm;
