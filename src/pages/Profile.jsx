import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function Profile() {
  const { darkMode } = useContext(ThemeContext);

  const [counts, setCounts] = useState({
    projects: 0,
    skills: 0,
    jobs: 0,
    notes: 0,
  });

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const username =
    localStorage.getItem("username") || "Developer";

  const [editName, setEditName] = useState(
    user.username || username
  );

  const [editEmail, setEditEmail] = useState(
    user.email || ""
  );

  const [photo, setPhoto] = useState(
    user.photo ||
      `https://ui-avatars.com/api/?name=${username}&background=2563eb&color=fff&size=200`
  );
  const [coverPhoto, setCoverPhoto] = useState(
  user.coverPhoto ||
    "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200"
);

const handleCover = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onloadend = () => {
    setCoverPhoto(reader.result);
  };

  reader.readAsDataURL(file);
};
  const handleImage = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onloadend = () => {
    setPhoto(reader.result);
  };

  reader.readAsDataURL(file);
};
  useEffect(() => {
    getCounts();
  }, []);

  const getCounts = async () => {
    try {
      const projects = await fetch("http://localhost:3000/projects");
      const skills = await fetch("http://localhost:3000/skills");
      const jobs = await fetch("http://localhost:3000/jobs");
      const notes = await fetch("http://localhost:3000/notes");

      const p = await projects.json();
      const s = await skills.json();
      const j = await jobs.json();
      const n = await notes.json();

      setCounts({
        projects: p.length,
        skills: s.length,
        jobs: j.length,
        notes: n.length,
      });
    } catch (err) {
      console.log(err);
    }
  };

  const joined = new Date().toLocaleDateString();

  const saveProfile = () => {
  const updatedUser = {
    ...user,
    username: editName,
    email: editEmail,
    photo,
    coverPhoto,
  };

  localStorage.setItem("user", JSON.stringify(updatedUser));
  localStorage.setItem("username", editName);

  alert("✅ Profile Updated!");

  window.location.reload();
};

  const logout = () => {
    localStorage.removeItem("isLogin");
    localStorage.removeItem("username");

    window.location.href = "/login";
  };

  return (
    <div
      className={`min-h-screen ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >
      <Sidebar />

      <div className="ml-64">

        <Navbar />

        <div className="p-8">

          <div
            className={`rounded-2xl shadow-xl p-8 ${
              darkMode
                ? "bg-gray-800"
                : "bg-white"
            }`}
          >
            <div className="relative mb-20">

  <img
    src={coverPhoto}
    alt=""
    className="w-full h-64 object-cover rounded-2xl"
  />

  <label className="absolute bottom-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer">

    📷 Change Cover

    <input
      type="file"
      accept="image/*"
      onChange={handleCover}
      className="hidden"
    />

  </label>

</div>

           <div className="flex flex-col items-center -mt-36 relative z-10">

              <img
                src={photo}
                alt=""
                className="w-44 h-44 rounded-full border-8 border-white shadow-2xl object-cover"
              />

             <div className="mt-5">

            <label className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg cursor-pointer">

              📷 Choose Photo

    <input
      type="file"
      accept="image/*"
      onChange={handleImage}
      className="hidden"
    />

  </label>

</div>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="border rounded-lg p-3 mt-5 w-full max-w-md text-center text-black font-bold text-xl"
              />

              <input
                type="email"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
                className="border rounded-lg p-3 mt-3 w-full max-w-md text-center text-black"
              />

              <p className="mt-4">
                📅 Joined : {joined}
              </p>

            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">

              <div className="bg-blue-500 text-white rounded-xl p-6 text-center">
                <h2 className="text-3xl font-bold">
                  {counts.projects}
                </h2>
                <p>Projects</p>
              </div>

              <div className="bg-green-500 text-white rounded-xl p-6 text-center">
                <h2 className="text-3xl font-bold">
                  {counts.skills}
                </h2>
                <p>Skills</p>
              </div>

              <div className="bg-red-500 text-white rounded-xl p-6 text-center">
                <h2 className="text-3xl font-bold">
                  {counts.jobs}
                </h2>
                <p>Jobs</p>
              </div>

              <div className="bg-purple-500 text-white rounded-xl p-6 text-center">
                <h2 className="text-3xl font-bold">
                  {counts.notes}
                </h2>
                <p>Notes</p>
              </div>

            </div>

            <div className="text-center mt-10">

              <button
                onClick={saveProfile}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl mr-4"
              >
                💾 Save Profile
              </button>

              <button
                onClick={logout}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-xl"
              >
                🚪 Logout
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}