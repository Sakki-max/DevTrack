import { useEffect, useState } from "react";

export default function Projects() {
  const API = "http://localhost:3000/projects";

  const [projects, setProjects] = useState([]);

  const [project, setProject] = useState({
    title: "",
    technology: "",
    status: "",
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    getProjects();
  }, []);

  const getProjects = async () => {
    const response = await fetch(API);
    const data = await response.json();
    setProjects(data);
  };

  const handleChange = (e) => {
    setProject({
      ...project,
      [e.target.name]: e.target.value,
    });
  };

  // Add Project
  const addProject = async () => {
    if (!project.title || !project.technology || !project.status) {
      alert("Please fill all fields");
      return;
    }

    const response = await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(project),
    });

    if (response.ok) {
      alert("Project Added Successfully");

      setProject({
        title: "",
        technology: "",
        status: "",
      });

      getProjects();
    }
  };

  // Delete Project
  const deleteProject = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) return;

    const response = await fetch(`${API}/${id}`, {
      method: "DELETE",
    });

    if (response.ok) {
      alert("Project Deleted Successfully");
      getProjects();
    }
  };

  // Edit Project
  const editProject = (item) => {
    setProject({
      title: item.title,
      technology: item.technology,
      status: item.status,
    });

    setEditId(item.id);
  };

  // Update Project
  const updateProject = async () => {
    const response = await fetch(`${API}/${editId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(project),
    });

    if (response.ok) {
      alert("Project Updated Successfully");

      setProject({
        title: "",
        technology: "",
        status: "",
      });

      setEditId(null);

      getProjects();
    }
  };

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">
        Project Manager
      </h1>

      <div className="bg-white shadow rounded-xl p-6 mb-8">

        <input
          className="border p-3 rounded w-full mb-4"
          placeholder="Project Title"
          name="title"
          value={project.title}
          onChange={handleChange}
        />

        <input
          className="border p-3 rounded w-full mb-4"
          placeholder="Technology"
          name="technology"
          value={project.technology}
          onChange={handleChange}
        />

        <select
          className="border p-3 rounded w-full mb-4"
          name="status"
          value={project.status}
          onChange={handleChange}
        >
          <option value="">Select Status</option>
          <option>Completed</option>
          <option>Ongoing</option>
          <option>Pending</option>
        </select>

        {editId ? (
          <button
            onClick={updateProject}
            className="bg-green-600 text-white px-6 py-3 rounded w-full"
          >
            Update Project
          </button>
        ) : (
          <button
            onClick={addProject}
            className="bg-blue-600 text-white px-6 py-3 rounded w-full"
          >
            Add Project
          </button>
        )}
      </div>

      <table className="w-full bg-white shadow rounded-xl overflow-hidden">

        <thead className="bg-blue-600 text-white">

          <tr>
            <th className="p-3">Title</th>
            <th>Technology</th>
            <th>Status</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {projects.map((item) => (

            <tr key={item.id} className="text-center border-b">

              <td className="p-3">{item.title}</td>

              <td>{item.technology}</td>

              <td>{item.status}</td>

              <td>

                <button
                  onClick={() => editProject(item)}
                  className="bg-yellow-500 px-4 py-1 rounded text-white mr-2"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteProject(item.id)}
                  className="bg-red-600 px-4 py-1 rounded text-white"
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