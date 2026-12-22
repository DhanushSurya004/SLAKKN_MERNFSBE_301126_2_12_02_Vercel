import AppRoutes from "../routes/AppRoutes"
import dhanush from "../assets/images/logo.jpeg"
import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <>
      <div className="fixed top-0 left-0 w-full z-50 flex justify-between items-center bg-black text-white">
        <div className="p-4 flex items-center gap-5">
          <img src={dhanush} alt="mylogo" className="w-10 h-10 rounded-3xl" />
          <h1 className="font-bold">DHANUSH SURYA SOMASUNDARAM</h1>
        </div>
        <div className=" flex gap-10 p-4">
          <Link to="/" className="hover:font-bold">Home</Link>
          <Link to="/tasks" className="hover:font-bold">Tasks</Link>
        </div>
      </div>
      <div className="pt-[90px]">
        <AppRoutes />
      </div>
    </>
  )
}

export default Navbar