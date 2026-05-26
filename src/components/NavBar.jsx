import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold cursor-pointer">JobPortal</h1>

        {/* Nav Links */}
        <ul className="flex space-x-6 text-lg font-medium">
          <li>
            <Link to={"/signup"}>
              <a className="hover:text-gray-200 transition">Signup</a>
            </Link>
          </li>
          <li>
            <Link to={"/joblist"}>
              <a href="/jobs" className="hover:text-gray-200 transition">
                Job List
              </a>
            </Link>
          </li>
          <li>
            <Link to={"/createjob"}>
              <a
                href="/create-job"
                className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition"
              >
                Create Job
              </a>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
