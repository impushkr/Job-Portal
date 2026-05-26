import { Outlet } from "react-router-dom";
import Navbar from "./components/NavBar";
import { JobProvider } from "./Context/JobContext";


export default function App(){

  return(
    <>
    <JobProvider>
    <Navbar/>
    <Outlet/>
    </JobProvider>
    </>
  )
}