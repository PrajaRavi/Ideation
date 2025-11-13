import { CotnactModel } from "../Models/contact.model.js";
import { async_Handler } from "../utils/async_handler.utility.js";
import { err_Handler } from "../utils/err_Handler.utility.js";

export const postcontact=async_Handler(async(req,resp,next)=>{
  try {
    
    let {name,email,message}=req.body;
    if(!name||!email||!message){
      return next(new err_Handler("All feilds are requried",400));
    }
    let Data = await CotnactModel.insertOne({
        name: req.body.name,
        email: req.body.email,
        message: req.body.message,
      });
      console.log(Data);
      return resp.send({success:true,msg:"Submit successfully"})
    } catch (error) {
      return resp.send({success:false,msg:error})
    }
    
})
export const contactdata=async_Handler(async(req,resp,next)=>{
  let Data=await CotnactModel.find();
  resp.send(Data);

})
export const deletecontact=async_Handler(async(req,resp,next)=>{
  let data=await CotnactModel.deleteOne({_id:req.params.id})
  resp.send(data);
})