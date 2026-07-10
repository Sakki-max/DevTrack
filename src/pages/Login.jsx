import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Login() {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleRegister = () => {
    if (
      !registerData.username ||
      !registerData.email ||
      !registerData.password
    ) {
      alert("Please fill all fields");
      return;
    }

    localStorage.setItem("user", JSON.stringify(registerData));

    alert("Registration Successful");

    setRegisterData({
      username: "",
      email: "",
      password: "",
    });

    setIsLogin(true);
  };

  const handleLogin = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please Register First");
      return;
    }

    if (
      loginData.email === user.email &&
      loginData.password === user.password
    ) {
      localStorage.setItem("isLogin", "true");
      localStorage.setItem("username", user.username);

      navigate("/");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-700 flex items-center justify-center p-6">

      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">

        {/* Left Side */}

        <div className="hidden md:flex flex-col justify-center items-center bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-10">

          <h1 className="text-5xl font-bold mb-5">
            🚀 DevTrack
          </h1>

          <p className="text-lg text-center">
            Manage your Projects, Skills,
            Jobs and Notes in one place.
          </p>

        </div>

        {/* Right Side */}

        <div className="p-10">

          <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">
            {isLogin ? "Login" : "Register"}
          </h2>

          {!isLogin && (
            <input
              type="text"
              placeholder="Username"
              value={registerData.username}
              onChange={(e) =>
                setRegisterData({
                  ...registerData,
                  username: e.target.value,
                })
              }
              className="w-full border rounded-xl p-4 mb-5"
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={
              isLogin
                ? loginData.email
                : registerData.email
            }
            onChange={(e) =>
              isLogin
                ? setLoginData({
                    ...loginData,
                    email: e.target.value,
                  })
                : setRegisterData({
                    ...registerData,
                    email: e.target.value,
                  })
            }
            className="w-full border rounded-xl p-4 mb-5"
          />

          <div className="relative mb-6">

  <input
    type={showPassword ? "text" : "password"}
    placeholder="Password"
    value={
      isLogin
        ? loginData.password
        : registerData.password
    }
    onChange={(e) =>
      isLogin
        ? setLoginData({
            ...loginData,
            password: e.target.value,
          })
        : setRegisterData({
            ...registerData,
            password: e.target.value,
          })
    }
    className="w-full border rounded-xl p-4 pr-12"
  />

  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute right-4 top-1/2 -translate-y-1/2"
  >
    {showPassword ? <FaEyeSlash /> : <FaEye />}
  </button>

</div>

          <button
            onClick={
              isLogin
                ? handleLogin
                : handleRegister
            }
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl text-lg font-semibold"
          >
            {isLogin ? "Login" : "Create Account"}
          </button>

          <p className="text-center mt-6">

            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-blue-600 font-bold ml-2"
            >
              {isLogin ? "Register" : "Login"}
            </button>

          </p>

        </div>

      </div>

    </div>
  );
}