import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { createContext, useEffect, useState } from "react";
import { app } from "../firebase/firebase.init";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const auth = getAuth(app);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); 

  const createUser = (email, password) => {
    setLoading(true); // optional
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const signInUser = (email, password) => {
    setLoading(true); // optional
    return signInWithEmailAndPassword(auth, email, password);
  };

  const updateUser = (updatedData)=>{
    return updateProfile(auth.currentUser,updatedData)
  }
  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false); 
    });

    return () => {
      unsubscribe();
    };
  }, [auth]);

  const obj = { auth,user, setUser, createUser, loading,setLoading, signInUser,updateUser };
  return (
    <AuthContext.Provider value={obj}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
