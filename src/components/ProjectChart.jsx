import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function ProjectChart({
  counts = {
    projects: 0,
    skills: 0,
    jobs: 0,
    notes: 0,
  },
}) {
  const data = {
    labels: ["Projects", "Skills", "Jobs", "Notes"],
    datasets: [
      {
        label: "Total Records",
        data: [
          counts.projects,
          counts.skills,
          counts.jobs,
          counts.notes,
        ],
        backgroundColor: [
          "#3B82F6",
          "#22C55E",
          "#EF4444",
          "#8B5CF6",
        ],
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return (
   <div className="bg-white/40 backdrop-blur-xl border border-white/30 rounded-3xl shadow-xl p-6 mt-8">
      <h2 className="text-2xl font-bold mb-4">
        Analytics
      </h2>

      <Bar data={data} options={options} />
    </div>
  );
}