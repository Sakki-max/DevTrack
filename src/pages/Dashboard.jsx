import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";
import ProjectChart from "../components/ProjectChart";

export default function Dashboard() {
  const { darkMode } = useContext(ThemeContext);
  const username = localStorage.getItem("username");
  const [counts, setCounts] = useState({
    projects: 0,
    skills: 0,
    jobs: 0,
    notes: 0,
  });

  const [recentProjects, setRecentProjects] = useState([]);
  const [goals, setGoals] = useState([]);

  useEffect(() => {
    getDashboardData();
  }, []);

  const getDashboardData = async () => {
    try {
      const projectRes = await fetch("http://localhost:3000/projects");
      const skillRes = await fetch("http://localhost:3000/skills");
      const jobRes = await fetch("http://localhost:3000/jobs");
      const noteRes = await fetch("http://localhost:3000/notes");
      const goalRes = await fetch("http://localhost:3000/goals");

      const projectData = await projectRes.json();
      const skillData = await skillRes.json();
      const jobData = await jobRes.json();
      const noteData = await noteRes.json();
      const goalData = await goalRes.json();

      setCounts({
        projects: projectData.length,
        skills: skillData.length,
        jobs: jobData.length,
        notes: noteData.length,
      });

      setRecentProjects(projectData.slice(-5).reverse());
      setGoals(goalData.slice(-5).reverse());
    } catch (error) {
      console.log(error);
    }
  };

 return (
  <div
    className={`relative min-h-screen overflow-hidden ${
      darkMode
        ? "bg-[#0B1120] text-white"
        : "bg-[#EEF4FF] text-black"
    }`}
  >
    {/* Floating Background */}

    <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/20 blur-[150px] rounded-full"></div>

    <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/20 blur-[180px] rounded-full"></div>

    <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-blue-500/20 blur-[120px] rounded-full"></div>

    <Sidebar />

    <div className="ml-80 p-6 relative z-10">

      <Navbar />

      <div className="mt-8">

        {/* Welcome */}

        <div
          className={`
          relative
          overflow-hidden
          rounded-[35px]
          border
          backdrop-blur-3xl
          shadow-2xl
          p-10
          ${
            darkMode
              ? "bg-white/10 border-white/10"
              : "bg-white/50 border-white/40"
          }
        `}
        >

          {/* Glow */}

          <div className="absolute -top-28 -right-28 w-96 h-96 rounded-full bg-cyan-400/20 blur-[120px]"></div>

          <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-violet-500/20 blur-[150px]"></div>

          <div className="relative z-10">

            <h1 className="text-5xl font-black">

              👋 Welcome, {username || "Developer"}

            </h1>

            <p className="mt-5 text-lg opacity-80">

              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}

            </p>

            <p className="text-lg mt-2 opacity-80">

              {new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}

            </p>

            <button
              className="
              mt-8
              px-8
              py-4
              rounded-2xl
              bg-gradient-to-r
              from-cyan-500
              to-blue-600
              text-white
              font-bold
              shadow-xl
              hover:scale-105
              transition
            "
            >
              🚀 Keep Building
            </button>

          </div>

        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mt-10">

          <DashboardCard
            title="Projects"
            value={counts.projects}
            color="bg-gradient-to-r from-cyan-500 to-blue-600"
          />

          <DashboardCard
            title="Skills"
            value={counts.skills}
            color="bg-gradient-to-r from-green-400 to-emerald-600"
          />

          <DashboardCard
            title="Jobs"
            value={counts.jobs}
            color="bg-gradient-to-r from-red-400 to-rose-600"
          />

          <DashboardCard
            title="Notes"
            value={counts.notes}
            color="bg-gradient-to-r from-violet-500 to-purple-700"
          />

        </div>

        {/* 👇 Yahin par stop karna hai.
            Agle part me Recent Projects + Analytics + Goals aayega */}

        
           {/* Recent Projects + Goals */}

<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">

  {/* Recent Projects */}

  <div
    className={`rounded-xl shadow p-6 ${
      darkMode
        ? "bg-white/10 backdrop-blur-xl border border-white/20 text-white"
        : "bg-white/50 backdrop-blur-xl border border-white/40 text-black"
    }`}
  >
    <h2 className="text-2xl font-bold mb-5">
      Recent Projects
    </h2>

    {recentProjects.length > 0 ? (
      <ul className="space-y-3">
        {recentProjects.map((item) => (
          <li key={item.id}>✔ {item.title}</li>
        ))}
      </ul>
    ) : (
      <p>No Projects Found</p>
    )}
  </div>

  {/* Goals */}

  <div
    className={`rounded-xl shadow p-6 ${
      darkMode
        ? "bg-white/10 backdrop-blur-xl border border-white/20 text-white"
        : "bg-white/50 backdrop-blur-xl border border-white/40 text-black"
    }`}
  >
    <h2 className="text-2xl font-bold mb-5">
      Today's Goals
    </h2>

    {goals.length > 0 ? (
      <ul className="space-y-3">
        {goals.map((goal) => (
          <li key={goal.id}>
            {goal.completed ? "✅" : "⬜"} {goal.task}
          </li>
        ))}
      </ul>
    ) : (
      <p>No Goals Found</p>
    )}
  </div>

</div>

{/* Chart */}

<div
  className={`rounded-xl shadow p-6 mt-8 ${
    darkMode
      ? "bg-white/10 backdrop-blur-xl border border-white/20 text-white"
      : "bg-white/50 backdrop-blur-xl border border-white/40 text-black"
  }`}
>
  <ProjectChart counts={counts} />
</div>

      </div>
    </div>
  </div>
  );
}