import { Link } from "react-router-dom"
import { useState } from "react"


const Nav = () => {
  const [open, setOpen] = useState(false)

  return (
    <div className="bg-blue-50 shadow-xl w-full p-4">
      
      {/* Top Section */}
      <div className="flex justify-between items-center">
        
        <div className="text-2xl font-bold">
          <h3>CCSMS</h3>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex flex-row items-center gap-8">
          <Link to="/home">Farmer</Link>
          <Link to="/cooperative">Cooperative</Link>
          <Link to="/delivery">Delivery</Link>
          <Link to="/report">Reports</Link>

          <li>
            <Link
              to="/"
              className="bg-red-900 p-2 text-white text-sm rounded hover:bg-red-700"
            >
              Logout
            </Link>
          </li>
        </ul>

     
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
        >
         
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="flex flex-col gap-4 mt-4 md:hidden">
          <Link to="/home">Farmer</Link>
          <Link to="/cooperative">Cooperative</Link>
          <Link to="/delivery">Delivery</Link>
          <Link to="/reports">Reports</Link>

          <li>
            <Link
              to="/"
              className="bg-red-900 p-2 text-white text-sm rounded hover:bg-red-700 inline-block"
            >
              Logout
            </Link>
          </li>
        </ul>
      )}
    </div>
  )
}

export default Nav