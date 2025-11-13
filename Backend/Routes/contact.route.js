import express from 'express'
import { contactdata, deletecontact, postcontact } from '../Controllers/contact.controller.js';
export const ContactRouter=express.Router();
ContactRouter.post("/contact",postcontact)
ContactRouter.get("/contactData",contactdata)
ContactRouter.delete("/DeleteContact/:id",deletecontact)