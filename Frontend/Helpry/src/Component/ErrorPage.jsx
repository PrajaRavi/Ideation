import { Link } from "react-router-dom";

// import { useRouteError } from "react-router-dom"
export default function ErrorPage() {
  // const error=useRouteError();
  // console.log(error)
  return (
    <div className="relative top-[100px] w-full h-[90vh] ">

  <div className="text-[#668922] font-bold md:text-4xl text-2xl">
      <h1>Error Ocured</h1>
      <h1>404, Page Not found!!!!!!!!!!!!!!!!</h1>
      <h1>PLEASE ENTER A VALID PATH</h1>
      <button><Link to={'/'}>Go To Home Page</Link></button>
      
    </div>
    </div>
  )
}
