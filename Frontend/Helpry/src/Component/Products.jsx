import React, { useContext, useEffect, useState } from "react";
import axios  from "axios";
import { AppContext } from "./Store";
const Products = ({CurrUserData}) => {
  let [users,setusers]=useState([])
  let [inputvalue,setinputvalue]=useState([])
  let [SearchedDAta,setSearchedDAta]=useState([])
  // let {CurrUserData}=useContext(AppContext);
  async function GetAllUserData(){
let {data}=await axios.get(`http://localhost:4500/user/GetAllUserData`);
if(data.success){
let curruser=JSON.parse(localStorage.getItem("user")).contact
let curruserpincode=JSON.parse(localStorage.getItem("user")).pincode
let newarr=(data.msg)?.filter((item,index)=>{
return item.contact!=curruser && item.pincode==curruserpincode
})
  setusers(newarr)
  // console.log(data.msg)
}
  }

  useEffect(()=>{
    // alert(CurrUserData.email)
GetAllUserData();
  },[])
  return (
    <div className="min-h-screen w-full  items-center justify-center fixed top-[40px] bg-white flex flex-col">
      <div className="text-[#577023] Polymorphism z-30 flex items-center  rounded-md justify-start gap-5 lg:w-[80%] hero h-[90vh] sm:w-[90%] w-[96%] max-w-[1300px]  flex-col ">
      {/* Fixed Search Bar */}
      <div id="mai" className="  top-0 left-0  md:w-[80%] w-full bg-white z-10 shadow-md ">
        <input
        onChange={(text)=>{
          console.log(text.target.value)
          setinputvalue(text.target.value)
          let newarr=users.filter((item,index)=>{
            return String(item.Profession).toLowerCase().includes((text.target.value).toLowerCase())||String(item.locality).toLowerCase().includes((text.target.value).toLowerCase())
          })
          setSearchedDAta(newarr)

        }}
          type="text"
          placeholder="Search locality or technisian..."
          className="w-full  h-full  rounded-lg  focus:outline-none"
        />
      </div>

      {/* Scrollable Cards Section */}
      <div className="mt-20 px-4 pb-6 w-full  overflow-y-scroll">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {inputvalue==""?users.map((user) => (
            <div
              key={user.contact}
              className="bg-gray-50 shadow-lg border min-h-[260px]  rounded-2xl  flex flex-col items-center text-center hover:shadow-xl transition"
            >
              {user.Profile!=""?

            <a  href="#"><img src={`http://localhost:4500/${user.Profile}`} alt="logo" className="w-25 h-25 rounded-full border-2 border-[#668922]" /></a>
          :
          <span  className="w-25 flex items-center justify-center font-bold text-xl h-25 bg-[#668922] text-white rounded-full">{String(user?.FirstName).length>10?String(user?.FirstName).split(0,10)+'..':String(user?.FirstName)}</span>
          }
              <h2 className="text-lg font-semibold text-gray-800">{`${user.FirstName} ${user.LastName}[${user.Profession}]`}</h2>
              <p className="text-sm text-gray-500">{user.email}</p>
              {/* <h6 className="text-start w-[80%]">address</h6> */}
              <p className="text-sm text-gray-500 mb-4">{user.locality}</p>
              <p className="text-sm text-gray-500 mb-4">{user.pincode}</p>
              {/* <p className="text-sm text-gray-500">{user.contact}</p> */}
              <button className=" w-[80%]  bg-[#577023] hover:bg-[#577023] text-white py-2 rounded-xl font-medium transition">
                Check
              </button>
            </div>
          )):SearchedDAta.map((user) => (
            <div
              key={user.contact}
              className="bg-gray-50 shadow-lg border min-h-[260px]  rounded-2xl  flex flex-col items-center text-center hover:shadow-xl transition"
            >
              {user.Profile!=""?

                        <a  href="#"><img src={`http://localhost:4500/${user.Profile}`} alt="logo" className="w-25 h-25 rounded-full border-2 border-[#668922]" /></a>
 :
          <span  className="w-25 flex items-center justify-center font-bold text-xl h-25 bg-[#668922] text-white rounded-full">{String(user?.FirstName).length>10?String(user?.FirstName).split(0,10)+'..':String(user?.FirstName)}</span>
          }
              <h2 className="text-lg font-semibold text-gray-800">{`${user.FirstName} ${user.LastName}[${user.Profession}]`}</h2>
              <p className="text-sm text-gray-500">{user.email}</p>
              {/* <h6 className="text-start w-[80%]">address</h6> */}
              <p className="text-sm text-gray-500 mb-4">{user.locality}</p>
              <p className="text-sm text-gray-500 mb-4">{user.pincode}</p>
              {/* <p className="text-sm text-gray-500">{user.contact}</p> */}
              <button className=" w-[80%]  bg-[#577023] hover:bg-[#577023] text-white py-2 rounded-xl font-medium transition">
                Check
              </button>
            </div>
          ))}
         
        </div>
      </div>
    </div>
    </div>
    
  );
};

export default Products;
