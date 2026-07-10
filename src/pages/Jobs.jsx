import { useEffect, useState } from "react";

export default function Jobs() {
  const API = "http://localhost:3000/jobs";

  const [jobs, setJobs] = useState([]);
  const [editId, setEditId] = useState(null);

  const [job, setJob] = useState({
    company: "",
    position: "",
    status: "",
  });

  useEffect(() => {
    getJobs();
  }, []);

  const getJobs = async () => {
    const response = await fetch(API);
    const data = await response.json();
    setJobs(data);
  };

  const handleChange = (e) => {
    setJob({
      ...job,
      [e.target.name]: e.target.value,
    });
  };

  const addJob = async () => {
    if (!job.company || !job.position || !job.status) {
      alert("Please fill all fields");
      return;
    }

    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(job),
    });

    setJob({
      company: "",
      position: "",
      status: "",
    });

    getJobs();
  };

  const deleteJob = async (id) => {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });

    getJobs();
  };

  const editJob = (item) => {
    setJob(item);
    setEditId(item.id);
  };

  const updateJob = async () => {
    await fetch(`${API}/${editId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(job),
    });

    setEditId(null);

    setJob({
      company: "",
      position: "",
      status: "",
    });

    getJobs();
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Jobs Manager</h1>

      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <input
          className="border p-3 rounded w-full mb-4"
          placeholder="Company Name"
          name="company"
          value={job.company}
          onChange={handleChange}
        />

        <input
          className="border p-3 rounded w-full mb-4"
          placeholder="Position"
          name="position"
          value={job.position}
          onChange={handleChange}
        />

        <select
          className="border p-3 rounded w-full mb-4"
          name="status"
          value={job.status}
          onChange={handleChange}
        >
          <option value="">Select Status</option>
          <option>Applied</option>
          <option>Interview</option>
          <option>Selected</option>
          <option>Rejected</option>
        </select>

        {editId ? (
          <button
            onClick={updateJob}
            className="bg-green-600 text-white w-full p-3 rounded"
          >
            Update Job
          </button>
        ) : (
          <button
            onClick={addJob}
            className="bg-blue-600 text-white w-full p-3 rounded"
          >
            Add Job
          </button>
        )}
      </div>

      <table className="w-full bg-white shadow rounded">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="p-3">Company</th>
            <th>Position</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {jobs.map((item) => (
            <tr key={item.id} className="text-center border-b">
              <td className="p-3">{item.company}</td>
              <td>{item.position}</td>
              <td>{item.status}</td>

              <td>
                <button
                  onClick={() => editJob(item)}
                  className="bg-yellow-500 text-white px-4 py-1 rounded mr-2"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteJob(item.id)}
                  className="bg-red-600 text-white px-4 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}