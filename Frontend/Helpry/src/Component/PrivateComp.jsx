import { useEffect, useState } from "react"
import { Outlet ,Navigate} from "react-router-dom"
import axios from "axios";
// Here outlet is used to check that user can acces our privatedata only if user is login

export default function PrivateComp() {
// const Auth=localStorage.getItem('user');

return (JSON.parse(localStorage.getItem("user"))?.email?<Outlet/>:<Navigate to={'/login'}/>)
 
}
