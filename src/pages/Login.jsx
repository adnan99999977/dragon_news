import { Link, useLocation, useNavigate } from "react-router";
import Navber from "../components/Navber";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthProvider";

const Login = () => {
  const { signInUser, setUser } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleLogIn = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    signInUser(email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        setUser(user);
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((error) => {
        setError(error.message);
      });
  };

  return (
    <>
      <div>
        <Navber />
      </div>
      <div className="border-1 border-gray-400 rounded-xl w-5/12  mx-auto center-items flex-col mt-11  py-9 ">
        <p className="font-bold text-3xl pb-7 mb-7 border-b-1 border-gray-200 ">
          Login your account
        </p>
        <form onSubmit={handleLogIn} className="space-y-5">
          <label>Email Address</label>
          <br />
          <input
            name="email"
            type="text"
            className="input w-[350px] "
            placeholder="Enter your email address"
          />
          <br />

          <label>Password</label>
          <br />
          <input
            name="password"
            type="text"
            className="input w-[350px] "
            placeholder="Enter your password"
          />
          <br />
          <button
            type="submit"
            className=" font-semibold w-full text-white px-8 py-2 bg-primary cursor-pointer hover:bg-white hover:text-black hover:outline-1 transition-all duration-200"
          >
            Log In{" "}
          </button>
          <p className="text-red-600 ml-3">{error}</p>
          <p className="text-center">
            Dont’t Have An Account ?
            <Link
              to={"/register"}
              className="text-secondary font-semibold hover:underline  "
            >
              Register
            </Link>
          </p>
        </form>
      </div>
    </>
  );
};

export default Login;
