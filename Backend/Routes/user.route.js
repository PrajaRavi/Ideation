import express from "express"
export const UserRouter=express.Router();
import multer from "multer";
import path from "path";
import fs from "fs";
import {verifytoken,GetUser,RefreshToken,GetUserDataByEmail,GetUserDringRefresh,GenrateTokenOnComingOnHomePage,SendResetPasswordOTP,SignUp,LogIn,VerifyOTPafterSignUp,GetAllUserData, DeleteUserById, UpdateuserById} from "../Controllers/user.controller.js"
// UserRouter.post("/signup")
const Storage3 = multer.diskStorage({
  // DESTINATION MEANS ALL ABOUT THAT WHERE WE HAVE TO SAVE OUR FILES
  destination: function (req, file, cb) {
    cb(null, "../Images/Adhar");
  },
  //HERE FILENAME MEANS IT IS ALL ABOUT WHAT WILL BE NAME OF OUR FILE
  filename: function (req, file, cb) {
    cb(null, `${file.originalname}`);
  },
});
const uploadadhar = multer({ storage: Storage3 });

UserRouter.get("/GetUserData/:email", verifytoken, GetUser);
UserRouter.get("/refresh/:email", RefreshToken,verifytoken,GetUserDringRefresh);
UserRouter.post("/VerifyOTPafterSignUp", VerifyOTPafterSignUp);
UserRouter.post("/SignUp",uploadadhar.single("aadhar"), SignUp);
UserRouter.post("/LogIn", LogIn);
UserRouter.post("/GenrateTokenOnComingOnHomePage", GenrateTokenOnComingOnHomePage);
UserRouter.post("/SendResetPassOTP", SendResetPasswordOTP);
UserRouter.get("/GetAllUserData", GetAllUserData);
UserRouter.get("/DeleteUserById/:id",DeleteUserById );
UserRouter.post("/updateuser/:id",UpdateuserById );

