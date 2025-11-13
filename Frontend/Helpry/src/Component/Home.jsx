import React from 'react'
import "../App.css"
import {FaArrowRight} from "react-icons/fa"
import PlumberAnimation from "../assets/Animation/Plumbers.json"
import electricaianAnimation from "../assets/Animation/Electrician.json"
import Housekeep from "../assets/Animation/Housekeep.json"
import furnitureAnimation from "../assets/Animation/furniture.json"
import carpentervideo from "../assets/video/carpenter.mp4"
import Lottie from 'react-lottie-player'
import Footer from './Footer'
import axios from "axios"
import { useState } from 'react'
import { toast } from 'react-toastify'
function Home() {
  const [formData, setFormData] = useState({
      name: "",
      email: "",
      message: "",
  
    });
     const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

    
  async function HandleContactFormSubmit(e){
    e.preventDefault();
    let {data}=await axios.post(`http://localhost:4500/contact/contact`,{name:formData.name,email:formData.email,message:formData.message})
if(data.success){
  window.location.reload();
}

  }
  return (
    <>
    <div className='flex items-center  w-full min-h-[90vh] flex-col relative top-[80px] justify-center gap-5  '>
      <div className="text-[#577023] Polymorphism z-30 flex items-center  rounded-md justify-center lg:w-[80%] hero h-[90vh] sm:w-[90%] w-[96%] max-w-[1300px]   ">
   <div className='text-center sm:w-[90%] w-[96%] flex flex-col items-center justify-center gap-10 md:gap-5 '>
      <h1 className='font-semibold text-5xl'>Welcome to <span id="ravi" className='font-bold top-5 sm:top-0 text-6xl'>HELPRY</span></h1>
      <p id="para" className='text-sm sm:text-[1.1rem] font-semibold text-[#577023]'>A One-stop shop for all your daily house work and needs. Stop Guessing! Start booking! We connect you with a network of varified,reliable,and affordabale local exprets for every job. it's the simple,trustworthy way to get things done</p>
    <a href="/products"><button className='flex items-center justify-center gap-5' id="Explore">Explore <span className="right_arrow"><FaArrowRight /></span></button></a>
    </div>
  </div>
  <div className="md:w-[80%]  sm:w-[98%] max-w-[1300px] Polymorphism1 " id="help">
 <main>
    <div className="help-intro text-[#668922] my-5">
      <h1>Need Help?</h1>
      <p className='text-[#668922]'>We’re here to assist you with your orders, account, or any other queries.</p>
    </div>
    
    <section className="help-categories" >
      <div className="category-card" 
    >
        <h3 className='md:text-xl' >Plumber</h3>
        <Lottie
      loop
      animationData={PlumberAnimation}
      play
      style={window.innerWidth>800?{ width: 300, height: 300 }:{ width: 150, height: 150 }}
    />
        </div>
      <div className="category-card">
        <h3 className='md:text-xl'>Electricians</h3>
        <Lottie
      loop
      animationData={electricaianAnimation}
      play
            style={window.innerWidth>800?{ width: 300, height: 300 }:{ width: 150, height: 150 }}

    />
      </div>
      <div className="category-card">
        <h3 className='md:text-xl' >Household works</h3>
         <Lottie
      loop
      animationData={Housekeep}
      play
            style={window.innerWidth>800?{ width: 300, height: 300 }:{ width: 150, height: 150 }}

    />
      </div>
      <div className="category-card">
        <h3 className='md:text-xl' >Packers & Movers</h3>
           <Lottie
      loop
      animationData={furnitureAnimation}
      play
            style={window.innerWidth>800?{ width: 300, height: 300 }:{ width: 150, height: 150 }}

    />
       </div>
      <div className="category-card">
        <h3 className='md:text-xl'>Carpenters</h3>
        <video src={carpentervideo} autoPlay loop ></video>
        </div>
    </section>

    
  </main>

</div>

 <section className="faq-section Polymorphism lg:w-[80%] hero h-full py-5 z-20 text-[#668922] sm:w-[90%] w-[96%] max-w-[1300px]">
      <h2 className='text-center font-bold text-xl' >Frequently Asked Questions</h2>

      <div className="faq">
        <h4>How can I track my order?</h4>
        <p>You can track your order status from the “My Orders” section after logging in.</p>
      </div>

      <div className="faq">
        <h4>What payment methods do you accept?</h4>
        <p>We accept all major credit/debit cards, UPI, and net banking.</p>
      </div>

      <div className="faq">
        <h4>How do I return a product?</h4>
        <p>Go to “My Orders”, select the product, and choose “Return” to start the process.</p>
      </div>
      <div className="contact flex flex-col items-center justify-center gap-5 ">

      <h2 className='font-bold sm:text-2xl'>Contact Support</h2>
      <form method="POST" onSubmit={HandleContactFormSubmit} className='md:w-[80%] w-[96%]'>
        <label for="name" >Full Name</label>
        <input type="text" onChange={handleChange} id="name" name="name" placeholder="Your name" required/>

        <label for="email">Email Address</label>
        <input type="email" name="email" onChange={handleChange} id="email" placeholder="you@example.com" required/>

        <label for="message">Message</label>
        <textarea id="message"  name="message" onChange={handleChange} rows="4" placeholder="Describe your issue..." required></textarea>

        <button type="submit">Submit</button>
      </form>
      </div>
    
    </section >
    <Footer/>
    </div>
    </>

  )
}

export default Home
