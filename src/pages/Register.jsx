import { useContext } from "react";
import Navber from "../components/Navber";
import { AuthContext } from "../context/AuthProvider";
import { useNavigate } from "react-router";

const Register = () => {
  const { createUser, setUser, updateUser } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    const name = e.target.username.value;
    const photo = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    createUser(email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        updateUser({
          displayName: name,
          photoURL: photo,
        })
          .then(() => {
            setUser({ ...user, displayName: name, photoURL: photo });
            navigate("/"); 
          })
          .catch((error) => {
            setUser(user);
            navigate("/");redirect
          });
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        // console.log(errorCode, errorMessage);
      });
  };

  return (
    <>
      <div>
        <Navber />{" "}
      </div>
      <div className="border-1 border-gray-400 rounded-xl w-5/12  mx-auto center-items flex-col mt-5  py-9 ">
        <p className="font-bold text-3xl pb-7 border-b mb-4 border-gray-200 ">
          Register your account
        </p>
        <form onSubmit={handleRegister} className="space-y-5">
          <label>User Name</label>
          <br />
          <input
            name="username"
            type="text"
            required
            className="input w-[350px] "
            placeholder="Enter your username"
          />
          <br />
          <label>Photo URL</label>
          <br />
          <input
            name="photo"
            type="text"
            required
            className="input w-[350px] "
            placeholder="Enter your photo url"
          />
          <br />
          <label>Email Address</label>
          <br />
          <input
            name="email"
            type="text"
            required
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
          <label className="label">
            <input
              required
              type="checkbox"
              defaultChecked
              className="checkbox"
            />
            Accept Term & Conditions
          </label>
          <button
            type="submit"
            className=" font-semibold w-full text-white px-8 py-2 bg-primary cursor-pointer hover:bg-white hover:text-black hover:outline-1 transition-all duration-200"
          >
            Register
          </button>
        </form>
      </div>
    </>
  );
};

export default Register;
