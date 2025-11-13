import mongoose from "mongoose";
const UserSchema = new mongoose.Schema(
  {
    FirstName: {
      type: String,
      },
    LastName: {
      type: String,
      },
    email: {
      type: String,
      unique: true,
    },
    password: {
      type: String,
    },
    accesstoken: {
      type: String,
      default: "",
    },
    address:{
      type:Object,
    },
    accesstokenExpiry: {
      type: Number,
      default: 0,
    },
    Profile: {
      type: String,
      default:""
    },
    Profession:{
      type:String,
      default:'customer'
    },
    locality:{
      type:String,
      default:''
    },
    pincode:{
      type:Number,
      default:0,
    },
    landmark:{
      type:String,
      
    },
    IsAdmin: {
      type: Boolean,
      default: false,
    },
    IsTechnisian:{
      type:Boolean,
      default:false
    },
    Aadhar:{
      type:String,
      default:''
    },
    contact: {
      type: String,
      unique: true,
    },
    verifyotp: {
      type: String,
      default: "",
    },
    verifyotpExpiresAt: {
      type: Number,
      default: 0,
    },
    isAccountVerified: {
      type: Boolean,
      default: false,
    },
    resetOtp: {
      type: String,
      default: "",
    },
    language: {
      type: String,
      default: "en",
    },
    resetOtpExpiresAt: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);
export const UserModel = mongoose.model("User", UserSchema);
