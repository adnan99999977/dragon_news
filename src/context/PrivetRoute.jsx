import React, { useContext } from "react";
import { AuthContext } from "./AuthProvider";
import { Navigate, useLocation } from "react-router";
import Loading from "../components/Loading";

const PrivetRoute = ({ children }) => {
    const location = useLocation()
  const { user,loading } = useContext(AuthContext);
  if(loading){
    return <Loading/>
  }
  if(user && user?.email){

      return children;
  }
  return <Navigate state={location.pathname} to={"/login"}></Navigate>
};

export default PrivetRoute;
