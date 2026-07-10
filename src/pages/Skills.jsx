import { useEffect, useState } from "react";

export default function Skills() {
  const API = "http://localhost:3000/skills";

  const [skills, setSkills] = useState([]);

  const [skill, setSkill] = useState({
    name: "",
    level: "",
    experience: "",
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    getSkills();
  }, []);

  const getSkills = async () => {
    const response = await fetch(API);
    const data = await response.json();
    setSkills(data);
  };

  const handleChange = (e) => {
    setSkill({
      ...skill,
      [e.target.name]: e.target.value,
    });
  };

  const addSkill = async () => {
    if (!skill.name || !skill.level || !skill.experience) {
      alert("Please fill all fields");
      return;
    }

    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(skill),
    });

    setSkill({
      name: "",
      level: "",
      experience: "",
    });

    getSkills();
  };

  const deleteSkill = async (id) => {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });

    getSkills();
  };

  const editSkill = (item) => {
    setSkill(item);
    setEditId(item.id);
  };

  const updateSkill = async () => {
    await fetch(`${API}/${editId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(skill),
    });

    setEditId(null);

    setSkill({
      name: "",
      level: "",
      experience: "",
    });

    getSkills();
  };

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">
        Skills Manager
      </h1>

      <div className="bg-white p-6 rounded-xl shadow mb-8">

        <input
          className="border p-3 rounded w-full mb-4"
          placeholder="Skill Name"
          name="name"
          value={skill.name}
          onChange={handleChange}
        />

        <select
          className="border p-3 rounded w-full mb-4"
          name="level"
          value={skill.level}
          onChange={handleChange}
        >
          <option value="">Select Level</option>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Expert</option>
        </select>

        <input
          className="border p-3 rounded w-full mb-4"
          placeholder="Experience"
          name="experience"
          value={skill.experience}
          onChange={handleChange}
        />

        {editId ? (
          <button
            onClick={updateSkill}
            className="bg-green-600 text-white p-3 rounded w-full"
          >
            Update Skill
          </button>
        ) : (
          <button
            onClick={addSkill}
            className="bg-blue-600 text-white p-3 rounded w-full"
          >
            Add Skill
          </button>
        )}
      </div>

      <table className="w-full bg-white shadow rounded">

        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="p-3">Skill</th>
            <th>Level</th>
            <th>Experience</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {skills.map((item) => (
            <tr key={item.id} className="text-center border-b">

              <td className="p-3">{item.name}</td>

              <td>{item.level}</td>

              <td>{item.experience}</td>

              <td>

                <button
                  onClick={() => editSkill(item)}
                  className="bg-yellow-500 text-white px-4 py-1 rounded mr-2"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteSkill(item.id)}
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