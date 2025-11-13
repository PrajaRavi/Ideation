import React, { useContext, useState } from "react";
import "../App.css"
import axios  from "axios";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { AppContext } from "./Store";
const Login = ({CurrUserData,setCurrUserData}) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  // let {CurrUserData,setCurrUserData}=useContext(AppContext);
  const navigate=useNavigate();
const {t}=useTranslation();
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit =async (e) => {
    e.preventDefault();
    

    
      axios.defaults.withCredentials=true;
      
      let {data}=await axios.post(`http://localhost:4500/user/LogIn`,{
        email:formData.email,
        password:formData.password,
        Credential:true,
      })
      if(data.msg=='Loged In Successfully'){
        
        let data1={
          FirstName:data.user.FirstName,
        LastName:data.user.LastName,
        email:data.user.email,
        contact:data.user.contact,
        userid:data.user._id,
        isvarified:data.user.isAccountVerified,
        language:data.user.language,
        Profile:data.user.Profile,
        pincode:data.user.pincode,
        locality:data.user.locality,
        landmark:data.user.landmark,
        Profession:data.user.Profession


        
        
        
      }
      // setCurrUserData(data.user)
      localStorage.setItem('user',JSON.stringify(data1))
      navigate('/')
      toast.success(t('loginsuccessfully'));

      
         window.location.reload();
    }
    if(data.msg=="Account does not exist"){
      toast.info(t('plzcreteanaccount'))
      navigate('/SignUp')
      return;
      
    }
    else if(data.msg=='Invalid Credentials'){
      toast.warning(t('invalidcredential'))
      return;
      
    }
    else if(data.msg=="You cannot access our website"){
      toast.error(t('youcannotaccess'))
      return;
    } };

  return (
    <>
    <div className="flex items-center   justify-center min-h-screen w-full z-50 Polymorphism1 p-4">
      <div className="md:w-[80%] sm:w-[90%] w-[96%] flex flex-col items-center justify-center h-full  rounded-2xl   p-8">

        <form id="signup" onSubmit={handleSubmit} className="relative bg-transparent lg:w-[60%] md:w-[80%] w-[92%]   flex items-center flex-col justify-center gap-5 ">
        <h2 className="text-3xl font-bold text-center text-[#486018] mb-6">
          Login here
        </h2>
          <input onChange={handleChange} type="email"className="bg-transparent border-1 border-[#486018] rounded-md px-4 py-3 text-sm  text-[#486018] w-[90%]" name="email" id="email" placeholder="email..." required autoComplete="off" />
          <input type="password" onChange={handleChange} className="bg-transparent border border-[#486018] rounded-md px-4 py-3 text-sm  text-[#486018] w-[90%]" name="password" id="password" placeholder="password.." required autoComplete="off" />
          <button
            type="submit"
           className="w-[90%] text-white hover:bg-[#486018] transition duration-300 bg-[#5e7e1e] py-2 rounded-lg font-semibold "
          >
            Login
          </button>
        </form>

      </div>
    </div>
    </>

  );
};

export default Login;
