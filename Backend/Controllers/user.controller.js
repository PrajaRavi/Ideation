import { UserModel } from "../Models/signupmodel.model.js";
import { async_Handler } from "../utils/async_handler.utility.js";
import { err_Handler } from "../utils/err_Handler.utility.js";
import bcrypt from "bcrypt";
import { transporter } from "../utils/nodemailer.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
export const SignUp = async (req, resp, next) => {
  const {
    FirstName,
    LastName,
    email,
    password,
    contact,
    Profession,
    locality,
    landmark,
    pincode,
  } = req.body;
  try {
    if (!FirstName || !LastName || !email || !password || !contact) {
      return next(new err_Handler("All feilds required", 450));
    }
    let UserExist = await UserModel.findOne({ email });
    if (UserExist) {
      // return next(new err_Handler("User already exist", 400));
      return resp.send({ success: false, msg: "User already exist" });
    }
    let otp = String(Math.floor(100000 + Math.random() * 900000));
    const mailoptions = {
      from: process.env.SENDER_EMAIL,
      to: email,
      subject: "OTP for Email verificaion!!!!!",
      text: `Hello welcome to our website RaviStudio.com and OTP for your email verification is : ${otp} [This OTP will be active only for 10 minutes]`,
    };
    let mydata = await transporter.sendMail(mailoptions);
    let HashPass = bcrypt.hashSync(String(password), Number(10));
    
    let UserInserted = await UserModel.insertOne({
      FirstName,
      LastName,
      email,
      password: HashPass,
      contact,
      Profession,
      locality,
      pincode,
      landmark,
      IsTechnisian:Profession!="Customer"?true:false,
      Aadhar: req.file?.filename,
    });
    if (!UserInserted) {
      return resp.send({ succes: false, msg: "user is not inserted" });
    }
    let Data = await UserModel.updateOne(
      { email },
      {
        $set: {
          verifyotp: otp,

          verifyotpExpiresAt: Date.now() + 10 * 60 * 1000,
        },
      }
    );

    console.log(mydata);

    return resp.send({ success: true, msg: "Sign Up Successfully" });
  } catch (error) {
    if (error.code == 11000 && error.keyPattern && error.keyPattern.contact) {
      // Duplicate phone number error
      return resp.send({ success: false, msg: "Phone number already exists" });
    }
    else if (
      error.code === "ECONNREFUSED" ||
      error.code === "ENOTFOUND" ||
      error.message.includes("getaddrinfo")
    ) {
      return resp.send({
        success: false,
        msg: "Network error: No internet connection. Please try again later.",
      });
    }
    console.log(error);
    return resp.send({ success: false, msg: error });
  }
};

export const GetUserDataByEmail = async (req, resp, next) => {
  try {
    let Data = await UserModel.findOne({ email: req.params.email });
    resp.send(Data);
  } catch (error) {
    return resp.send({ succes: false, msg: error });
  }
};
export const LogIn = async (req, resp, next) => {
  try {
    let { email, password } = req.body;
    let User = await UserModel.findOne({ email });
    if (!User) {
      // return next(new err_Handler("Account does not exist"));
      return resp.send({ success: false, msg: "Account does not exist" });
    }
    let IsPassMatch = bcrypt.compareSync(password, User.password);
    if (IsPassMatch) {
      const Token = jwt.sign({ id: User._id }, process.env.MY_SECRET_KEY, {
        algorithm: "HS256",
        expiresIn: "20s",
      }); //HERE first parameter is a paload which can be a string object etc basically init we have to fill detail of the user that we want to share with this token
      let data = await UserModel.updateOne(
        {
          _id: User._id,
        },
        {
          $set: {
            accesstoken: Token,

            accesstokenExpiry: Date.now() + 40 * 1000,
          },
        }
      );
      resp.send({
        success: true,
        msg: "Loged In Successfully",
        user: User,
      });
    } else {
      return resp.send({ success: false, msg: "Invalid Credentials" });
    }
  } catch (error) {
    return resp.send({ success: false, msg: error });
  }
};
export const GenrateTokenOnComingOnHomePage = async_Handler(
  async (req, resp, next) => {
    let { email } = req.body;
    let User = await UserModel.findOne({ email });
    if (User.accesstoken != "") {
      let data = await UserModel.updateOne(
        { email },
        { $set: { accesstoken: "" } }
      );
      const Token = jwt.sign({ id: User._id }, process.env.MY_SECRET_KEY, {
        algorithm: "HS256",
        expiresIn: "20s",
      });
      let data1 = await UserModel.updateOne(
        { email },
        {
          $set: {
            accesstoken: Token,
            accesstokenExpiry: Date.now() + 40 * 1000,
          },
        }
      );
      return resp.send({ success: true, msg: "Genrated successfully" });
    } else {
      const Token = jwt.sign({ id: User._id }, process.env.MY_SECRET_KEY, {
        algorithm: "HS256",
        expiresIn: "20s",
      });
      let data1 = await UserModel.updateOne(
        { email },
        {
          $set: {
            accesstoken: Token,
            accesstokenExpiry: Date.now() + 40 * 1000,
          },
        }
      );
      return resp.send("Genrated successfully");
    }
  }
);
// this requries params
export const verifytoken = async_Handler(async (req, resp, next) => {
  // We will check for token verification only if the user is authencticated so before verifying the token we have to  check that if user is authnticated or not   so this fuction can also work as a middleware
  let token = await UserModel.findOne({ email: req.params.email });
  const Token = token.accesstoken;
  console.log(Token)
  if (!Token) {
    // return resp.send("Token Not found");
    return next(new err_Handler("Token Not found", 400));
  } else {
    jwt.verify(String(Token), process.env.MY_SECRET_KEY, (err, user) => {
      if (err) {
        console.log(err.message);
      } else {
        req.id = user.id;

        next();
      }
    });
  }
});
export const GetUserDringRefresh = async_Handler(async (req, res) => {
  let userid = req.id;
  // console.log(userid)

  let user = await UserModel.findById(userid, "-password");
  res.send(user.FirstName);
});

export const GetUser = async_Handler(async (req, resp, next) => {
  let userid = req.id;
  // console.log(userid)

  let user = await UserModel.findById(userid).select(
    "-password  -isAccountVerified -accesstoken"
  );
  return resp.send(user);
});

export const RefreshToken = async_Handler(async (req, resp, next) => {
  let user = await UserModel.findOne({ email: req.params.email });

  let PrevToken = user.accesstoken;
  // console.log(PrevToken)
  if (!PrevToken) {
    return next(new err_Handler("Token not found", 400));
  }
  // console.log(PrevToken)
  jwt.verify(
    String(PrevToken),
    process.env.MY_SECRET_KEY,
    async (err, User) => {
      if (err) {
        console.log(err)
        return next(new err_Handler("Got err token"));
      }
      let token = jwt.sign({ id: User.id }, process.env.MY_SECRET_KEY, {
        algorithm: "HS256",
        expiresIn: "20s",
      });
      let data = await UserModel.updateOne(
        { email: req.params.email },
        {
          $set: {
            accesstoken: token,
          },
        }
      );
      return resp.send({ success: true, msg: "Ha Ha Ha !!!!!!" });
    }
  );
});

export const SendResetPasswordOTP = async_Handler(async (req, resp, next) => {
  let { email } = req.body;
  if (!email) {
    return resp.send({ success: false, message: "Please Provide email" });
  }

  const user = await UserModel.findOne({ email });
  if (!user) {
    return next(new err_Handler("user not found", 400));
  } else {
    let otp = String(Math.floor(100000 + Math.random() * 900000));
    const mailoptions = {
      from: process.env.SENDER_EMAIL,
      to: user.email,
      subject: " Reset Password OTP",
      text: `OTP for Reset your Password  is ${otp} [This OTP will be active only for 5 minutes]`,
    };

    await transporter.sendMail(mailoptions);
    let Data = await UserModel.updateOne(
      { email },
      {
        $set: {
          resetOtp: otp,

          resetOtpExpiresAt: Date.now() + 5 * 60 * 1000,
        },
      }
    );

    // console.log(Data);
    resp.send(Data);
  }
});
export const VerifyOTPafterSignUp = async_Handler(async (req, resp) => {
  const { email, OTP } = req.body;

  let user = await UserModel.findOne({ email });
  if (!user) {
    return resp.send({ success: false, msg: "user not found" });
  } else {
    if (user.verifyotp == "" || user.verifyotp != OTP) {
      return resp.send({ success: false, msg: "Invalid OTP" });
    }
    if (user.resetOtpExpiresAt > Date.now()) {
      return resp.send({ success: false, msg: "OTP is expired" });
    }
    let Data = await UserModel.updateOne(
      { email },
      {
        $set: {
          verifyotp: "",
          verifyotpExpiresAt: 0,
          isAccountVerified: true,
        },
      }
    );
    return resp.send({
      success: true,
      msg: "Email verified successfully!!!",
    });
  }
});
export const GetAllUserData = async (req, resp, next) => {
  try {
    let data = await UserModel.find();
    return resp.send({ success: true, msg: data });
  } catch (error) {
    return resp.send({ success: false, msg: error });
  }
};

export const DeleteUserById=async(req,resp,next)=>{
  try {
    let data=await UserModel.deleteOne({_id:req.params.id})
    return resp.send({success:true,msg:data})
  } catch (error) {
    return resp.send({ success: false, msg: error });
    
  }
}
export const UpdateuserById =async (req,resp,next)=>{
  try {
    const {
    FirstName,
    LastName,
    email,
    password,
    contact,
    Profession,
    locality,
    landmark,
    pincode,
  } = req.body;
  let data=await UserModel.updateOne({_id:req.params.id},{$set:{
    FirstName,
     LastName,
    email,
    password,
    contact,
    Profession,
    locality,
    landmark,
    pincode,
  
    
  }})
  console.log(data)
  return resp.send({success:true,msg:"done"})
    
  } catch (error) {
    return resp.send({succes:false,msg:error})
  }
}