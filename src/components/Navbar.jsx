import { Link } from "react-router-dom"
import Logo from "../assets/logo.png"

const Navbar = () => {
  return (
    <div className="flex space-x-8 pl-3 py-4 items-center">
        <img className="w-[70px]" src={Logo} alt="cinema" />
        <Link to="/" className="text-2xl text-blue-400 font-bold cursor-pointer">Movies</Link>
        <Link to="/watchlist" className="text-2xl text-blue-400 font-bold cursor-pointer">WatchList</Link>
        <Link to="/recommend" className="text-2xl text-blue-400 font-bold cursor-pointer">Movie Recommendation</Link>
    </div>
  )
}

export default Navbar