import mongoose from "mongoose"
const ContactScheme=new mongoose.Schema({
  name:String,
  email:String,
  message:String,

  
})
export const CotnactModel=mongoose.model("Contact",ContactScheme)