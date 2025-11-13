import React, { useState } from "react";
import "../App.css"
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios"
const VarifyEmail = () => {
  const [formData, setFormData] = useState({
    email: "",
    otp: "",
  });
  const navigate=useNavigate();
  const params = useParams();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  async function handleSubmit(e){
    e.preventDefault()
      try {
        let {data}=await axios.post(`http://localhost:4500/user/VerifyOTPafterSignUp`,{
          email:params.email,
          OTP:formData.otp
        })
        console.log(data)
        if(data.success==false){
          toast.error(data.msg)
        }
        if(data.success==false&&data.msg=='user not found'){
          toast.error(data.msg)
          // alert('run')
          navigate('/signup')

        }
        if(data.success==true) {
          toast.success(data.msg)
          navigate('/login')

        }

      } catch (error) {
        console.log(error)
      }
  }

  return (
    <div className="flex items-center   justify-center min-h-screen w-full z-30 p-4">
      <div className="md:w-[80%] sm:w-[90%] w-[96%] flex flex-col items-center justify-center h-full  rounded-2xl   p-8">

        <form id="signup" onSubmit={handleSubmit} className="relative bg-transparent lg:w-[60%] md:w-[80%] w-[92%]   flex items-center flex-col justify-center gap-5 ">
        <h2 className="text-3xl font-bold text-center text-[#668922] mb-6">
          Varify it's you
        </h2>
          <input type="email" value={params.email} onChange={handleChange} className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" name="email" id="email" placeholder="email..." required />
          <input type="number" name="otp" id="otp" onChange={handleChange} className="bg-transparent border border-[#668922] rounded-md px-4 py-3 text-sm  text-[#668922] w-[90%]" required placeholder="otp..." />
          <button
            type="submit"
            className="w-[90%] text-white hover:bg-[#486018] transition duration-300 bg-[#5e7e1e] py-2 rounded-lg font-semibold shadow-md"
          >
            Login
          </button>
        </form>

      </div>
    </div>
  );
};

export default VarifyEmail;