import React, { useContext } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../context/AuthProvider";
import { signOut } from "firebase/auth";
import  photo from "/assets/boy.png";

const Navber = () => {
  const { user, auth } = useContext(AuthContext);
  

  const handleLogOut = () => {
    
    signOut(auth)
      .then(() => {})
      .catch((error) => {
        alert(error);
      });
  };

  return (
    <div className="mt-4 flex items-center justify-between ">
      <div></div>
      <div className=" flex gap-4 px-15 ml-44 nav_link text-gray-500 ">
        <NavLink className="hover:text-gray-900 text-lg" to={"/"}>
          Home
        </NavLink>
        <NavLink className="hover:text-gray-900 text-lg" to={"/about"}>
          About
        </NavLink>
        <NavLink className="hover:text-gray-900 text-lg" to={"/career"}>
          Career
        </NavLink>
      </div>
      <div className="center-items gap-4">
        <img className="w-13 rounded-full" src={`${user?user.photoURL : photo  }`} alt="" />
        {user ? (
          <button
            onClick={handleLogOut}
            className="text-white px-8 py-2 bg-primary cursor-pointer hover:bg-white hover:text-black hover:outline-1 transition-all duration-200 font-semibold"
          >
            Log Out
          </button>
        ) : (
          <Link
            to={"/login"}
            className="text-white px-8 py-2 bg-primary cursor-pointer hover:bg-white hover:text-black hover:outline-1 transition-all duration-200 font-semibold"
          >
            {" "}
            Log In
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navber;
