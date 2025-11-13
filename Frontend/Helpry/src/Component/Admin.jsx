import axios from "axios";
import "../App.css"
import React, { useEffect, useState } from "react";
import { ImCross } from "react-icons/im";
import { toast } from "react-toastify";

const Admin = () => {
  const [activeSection, setActiveSection] = useState("contacts");
  let [AllUserData,setAllUserData]=useState([])
let [AllContactData,setAllContactData]=useState([])
async function GetAllUserData(){
let {data}=await axios.get(`http://localhost:4500/user/GetAllUserData`);
if(data.success){
setAllUserData(data.msg)
}
  }
  async function GetAllContact(){
let {data}=await axios.get(`http://localhost:4500/contact/contactData`);
setAllContactData(data)

  }
  const contacts = [
    { id: 1, name: "Aman Prajapati", email: "aman@gmail.com", message: "Need support" },
    { id: 2, name: "Riya Sharma", email: "riya@gmail.com", message: "Issue with login" },
  ];

  const users = [
    { id: 1, username: "devaman", email: "devaman@gmail.com", role: "Admin" },
    { id: 2, username: "riya", email: "riya@gmail.com", role: "User" },
    { id: 3, username: "john", email: "john@gmail.com", role: "User" },
    { id: 3, username: "john", email: "john@gmail.com", role: "User" },
    { id: 3, username: "john", email: "john@gmail.com", role: "User" },
    { id: 3, username: "john", email: "john@gmail.com", role: "User" },
    { id: 3, username: "john", email: "john@gmail.com", role: "User" },
  ];
  async function HandleContactDelete(id){
let {data}=await axios.delete(`http://localhost:4500/contact/DeleteContact/${id}`);

    let newarr=AllContactData.filter((item,index)=>{
      return item._id!=id
    })
    setAllContactData(newarr)
  }
  async function HandleUserDelete(id){
    if(id!=JSON.parse(localStorage.getItem("user")).userid){
// /DeleteUserById/:id
let {data}=await axios.get(`http://localhost:4500/user/DeleteUserById/${id}`);


      let filterData=AllUserData.filter((item,index)=>{
        return item._id!=id;
      })
      setAllUserData(filterData)
    }
    else{
      toast.error("You can't delete yourself")
    }
  }
useEffect(()=>{
GetAllUserData();
GetAllContact();
},[])
  return (
    <div className="flex min-h-screen relative top-[100px] bg-gray-100">
      {/* Left Sidebar */}
      <div className="w-1/4 bg-[#668922] text-white p-6 flex flex-col space-y-4 fixed h-full md:relative md:w-1/5">
        <h1 className="text-2xl font-bold mb-6 text-center">Admin Panel</h1>
        <button
          onClick={() => setActiveSection("contacts")}
          className={`py-2 px-4 rounded-lg text-left transition-all ${
            activeSection === "contacts" ? "bg-[#2f3f0e]" : "hover:bg-[#4c6519]"
          }`}
        >
          Contacts
        </button>
        <button
          onClick={() => setActiveSection("users")}
          className={`py-2 px-4 rounded-lg text-left transition-all ${
            activeSection === "users" ? "bg-[#425717]" : "hover:bg-[#4f6919]"
          }`}
        >
          Users
        </button>
      </div>

      {/* Right Content Area */}
      <div className="flex-1 ml-[25%] md:ml-0 p-6 md:p-8">
        <h2 className="text-2xl font-semibold mb-6 capitalize">{activeSection}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeSection === "contacts" &&
            AllContactData?.map((contact) => (
              <div
                key={contact.id}
                className="bg-white contact-card relative shadow-md rounded-lg p-4 hover:shadow-lg transition"
              >
                <ImCross onClick={()=>{
                  HandleContactDelete(contact._id)
                }}  className="absolute cursor-pointer top-2 right-3"/>
                <h3 className="font-bold text-lg">{contact.name}</h3>
                <p className="text-gray-600 text-sm">{contact.email}</p>
                <p className="mt-2 text-gray-800">{contact.message}</p>
              </div>
            ))}

          {activeSection === "users" &&
            AllUserData?.map((user) => (
              <div
              id="admin-card"
                key={user.contact}
                className="bg-white relative shadow-md rounded-lg p-4 hover:shadow-lg transition"

              >
                <ImCross onClick={()=>{
                  HandleUserDelete(user._id)
                }} className="absolute top-2 right-2 cursor-pointer"/>
                <h3>id:{user._id}</h3>
                <h3>phone:{user.contact}</h3>
                <h3 className="font-bold text-lg">{user.FirstName}</h3>
                <p className="text-gray-600 text-sm">{user.email}</p>
                <h4  className=" mt-2 px-5 py-1 text-sm bg-[#668922]  w-fit  text-white  rounded-md">
                  Admin:{String(user.IsAdmin)}
                </h4>
                <h4  className=" mt-2 px-5 py-1 text-sm bg-[#668922] w-fit  text-white  rounded-md">
                  Technisian:{String(user.IsTechnisian)}
                </h4>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Admin;
