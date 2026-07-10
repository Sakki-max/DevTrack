import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import {
  FaBell,
  FaMoon,
  FaSun,
  FaSearch,
} from "react-icons/fa";

export default function Navbar() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const username =
    localStorage.getItem("username") || "Developer";

  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  const photo =
    user.photo ||
    `https://ui-avatars.com/api/?name=${username}&background=2563eb&color=fff`;

  return (
    <div className="px-8 pt-6">

      <div
        className={`
        h-20
        rounded-3xl
        backdrop-blur-3xl
        border
        flex
        items-center
        justify-between
        px-8
        shadow-2xl
        ${
          darkMode
            ? "bg-white/10 border-white/10 text-white"
            : "bg-white/60 border-white/40 text-gray-900"
        }
      `}
      >
        {/* Left */}

        <div>

          <h1 className="text-3xl font-bold">
            👋 Hello, {username}
          </h1>

          <p
            className={`text-sm ${
              darkMode
                ? "text-gray-300"
                : "text-gray-600"
            }`}
          >
            Welcome Back to DevTrack
          </p>

        </div>

        {/* Right */}

        <div className="flex items-center gap-5">

          {/* Search */}

          <div
            className={`
            flex
            items-center
            gap-3
            px-5
            py-3
            rounded-2xl
            ${
              darkMode
                ? "bg-white/10"
                : "bg-white/70"
            }
          `}
          >
            <FaSearch />

            <input
  type="text"
  placeholder="Search Projects, Skills..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {

      const text = search.toLowerCase();

      if (text.includes("project")) {
        navigate("/projects");
      }

      else if (text.includes("skill")) {
        navigate("/skills");
      }

      else if (text.includes("job")) {
        navigate("/jobs");
      }

      else if (text.includes("note")) {
        navigate("/notes");
      }

      else if (text.includes("goal")) {
        navigate("/goals");
      }

      else if (text.includes("github")) {
        navigate("/github");
      }

      else if (text.includes("profile")) {
        navigate("/profile");
      }

      else if (text.includes("dashboard")) {
        navigate("/");
      }

      else {
        alert("No Matching Page Found");
      }

      setSearch("");
    }
  }}
  className="bg-transparent outline-none w-52"
/>

          </div>

          {/* Bell */}

          <button
            className={`
            w-12
            h-12
            rounded-2xl
            text-xl
            transition
            hover:scale-110
            ${
              darkMode
                ? "bg-white/10"
                : "bg-white/70"
            }
          `}
          >
            <FaBell />
          </button>

          {/* Theme */}

          <button
            onClick={toggleTheme}
            className="
            w-12
            h-12
            rounded-2xl
            bg-gradient-to-r
            from-cyan-500
            to-blue-600
            text-white
            hover:scale-110
            transition
          "
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>

          {/* Avatar */}

          <img
            src={photo}
            alt=""
            className="
            w-12
            h-12
            rounded-full
            border-2
            border-cyan-400
            object-cover
            shadow-lg
          "
          />

        </div>

      </div>

    </div>
  );
}