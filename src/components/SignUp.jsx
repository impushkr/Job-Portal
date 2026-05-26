import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SignUp() {
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [signUpError, setSignUpError] = useState("");
  const navigate = useNavigate();

  function handlesubmit(e) {
    e.preventDefault();

    if (userName === "" || userEmail === "" || userPassword === "") {
      return setSignUpError("fill all sections");
    } else if (userPassword.length <= 6) {
      return setSignUpError("password must be atleast 8 characters");
    } else {
      setSignUpError("");
      alert("Signup Successfully");
      navigate("/joblist");
    }
  }
  return (
    <>
      <div className="w-full min-h-screen flex justify-center bg-gray-200">
        <form
          onSubmit={handlesubmit}
          className="flex flex-col gap-4 bg-white h-[60vh] w-[30vw] items-center shadow mt-[10vh]"
        >
          <h1 className="m-6 text-3xl font-semibold text-blue-600 ">
            Sign Up{" "}
          </h1>
          <input
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            type="text"
            placeholder="Enter Your Name"
            className="border rounded-2xl p-5 h-[6vh] w-[25vw] hover:shadow-lg"
          />
          <input
            value={userEmail}
            onChange={(e) => setUserEmail(e.target.value)}
            type="email"
            placeholder="Enter Your @email"
            className="border rounded-2xl p-5 h-[6vh] w-[25vw] hover:shadow-lg"
          />
          <input
            value={userPassword}
            onChange={(e) => setUserPassword(e.target.value)}
            type="password"
            placeholder="Enter Your Password"
            className="border rounded-2xl p-5 h-[6vh] w-[25vw] hover:shadow-lg"
          />
          <p className="text-xs text-red-500 mr-[18vw]">{signUpError}</p>
          <button className="border rounded-2xl h-[6vh] w-[25vw] hover:scale-95 transition bg-blue-500 text-white">
            Sign Up
          </button>
        </form>
      </div>
    </>
  );
}
