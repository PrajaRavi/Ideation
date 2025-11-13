import express from "express"
import dotenv from  "dotenv"
import cors from "cors"
import multer from "multer"
import { DBConnect } from "./Config/DBConnect.js";
import { UserRouter } from "./Routes/user.route.js";
import { UserModel } from "./Models/signupmodel.model.js";
import { ContactRouter } from "./Routes/contact.route.js";
dotenv.config();
let PORT=process.env.PORT;
const app=express();

app.use(
  cors({
    origin: ['http://localhost:5173'],
    credentials: true,
  })
);
app.use(express.static("./Images/Adhar"));
app.use(express.static("./Images/Profile"));

app.use(express.json());


// app.post("/upload-aadhar", upload.single("aadhar"), async (req, res) => {
//   if (!req.file) return res.status(400).json({ error: "No file uploaded" });

//   res.send({ message: "Aadhaar uploaded successfully", path: req.file.path });
// });


// connecting with database
DBConnect();

// all rotues
app.use("/user", UserRouter);
app.use("/contact", ContactRouter);

const Storage2 = multer.diskStorage({
  // DESTINATION MEANS ALL ABOUT THAT WHERE WE HAVE TO SAVE OUR FILES
  destination: function (req, file, cb) {
    cb(null, `./Images/Profile`);
  },
  //HERE FILENAME MEANS IT IS ALL ABOUT WHAT WILL BE NAME OF OUR FILE
  filename: function (req, file, cb) {
    cb(null, `UserProfile.png`);
  },
});
const upload2 = multer({ storage: Storage2 });

app.post(
  "/SearchApiForAddDP/:email",
  upload2.single("Profile"),
  async (req, resp) => {
    try {
      
      let Data = await UserModel.updateOne(
        { email: req.params.email },
        { $set: { Profile: req.file.filename } }
    );
    if (!Data) {
      resp.send("User Not Found");
      console.log("user not found")
    } else {
      resp.send(Data);
    }
  } catch (error) {
    console.log(error)
    return resp.send({success:false,msg:error})
  }
  }
);



app.listen(PORT,()=>{
console.log(`server is runnign at port of ${PORT}`)
});

