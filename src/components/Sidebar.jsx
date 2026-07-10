import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaProjectDiagram,
  FaLaptopCode,
  FaBriefcase,
  FaStickyNote,
  FaGithub,
  FaUser,
  FaCheckCircle,
} from "react-icons/fa";

import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Sidebar() {
  const { darkMode } = useContext(ThemeContext);

  const menus = [
    { name: "Dashboard", path: "/", icon: <FaHome /> },
    { name: "Projects", path: "/projects", icon: <FaProjectDiagram /> },
    { name: "Skills", path: "/skills", icon: <FaLaptopCode /> },
    { name: "Jobs", path: "/jobs", icon: <FaBriefcase /> },
    { name: "Notes", path: "/notes", icon: <FaStickyNote /> },
    { name: "GitHub", path: "/github", icon: <FaGithub /> },
    { name: "Goals", path: "/goals", icon: <FaCheckCircle /> },
    { name: "Profile", path: "/profile", icon: <FaUser /> },
  ];

  return (
    <div
      className={`fixed left-0 top-0 w-72 h-screen border-r backdrop-blur-2xl z-50
      ${
        darkMode
          ? "bg-[#111827]/90 border-white/10 text-white"
          : "bg-white/95 border-gray-200 text-gray-800"
      }`}
    >
      <div className="text-3xl font-bold text-center py-8">
        🚀 DevTrack
      </div>

      <ul className="px-4 space-y-2">

        {menus.map((item) => (
          <li key={item.name}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
  `group flex items-center gap-4 mx-3 my-2 px-5 py-4 rounded-2xl transition-all duration-300 transform
  ${
    isActive
      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-xl scale-105"
      : darkMode
      ? "text-gray-300 hover:bg-white/10 hover:text-white hover:scale-105 hover:shadow-lg"
      : "text-gray-700 hover:bg-blue-100 hover:text-blue-700 hover:scale-105 hover:shadow-lg"
  }`
}
            >
              <span className="text-xl transition-all duration-300 group-hover:scale-125 group-hover:rotate-12">
  {item.icon}
</span>
             <span className="font-semibold tracking-wide transition-all duration-300 group-hover:translate-x-2">
  {item.name}
</span>
            </NavLink>
          </li>
        ))}

      </ul>
    </div>
  );
}