import { useEffect, useState } from "react";

export default function Notes() {
  const API = "http://localhost:3000/notes";

  const [notes, setNotes] = useState([]);
  const [editId, setEditId] = useState(null);

  const [note, setNote] = useState({
    title: "",
    description: "",
  });

  useEffect(() => {
    getNotes();
  }, []);

  const getNotes = async () => {
    const response = await fetch(API);
    const data = await response.json();
    setNotes(data);
  };

  const handleChange = (e) => {
    setNote({
      ...note,
      [e.target.name]: e.target.value,
    });
  };

  const addNote = async () => {
    if (!note.title || !note.description) {
      alert("Please fill all fields");
      return;
    }

    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(note),
    });

    setNote({
      title: "",
      description: "",
    });

    getNotes();
  };

  const deleteNote = async (id) => {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });

    getNotes();
  };

  const editNote = (item) => {
    setNote(item);
    setEditId(item.id);
  };

  const updateNote = async () => {
    await fetch(`${API}/${editId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(note),
    });

    setEditId(null);

    setNote({
      title: "",
      description: "",
    });

    getNotes();
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Notes Manager</h1>

      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <input
          className="border p-3 rounded w-full mb-4"
          placeholder="Title"
          name="title"
          value={note.title}
          onChange={handleChange}
        />

        <textarea
          className="border p-3 rounded w-full mb-4"
          rows="4"
          placeholder="Description"
          name="description"
          value={note.description}
          onChange={handleChange}
        ></textarea>

        {editId ? (
          <button
            onClick={updateNote}
            className="bg-green-600 text-white w-full p-3 rounded"
          >
            Update Note
          </button>
        ) : (
          <button
            onClick={addNote}
            className="bg-blue-600 text-white w-full p-3 rounded"
          >
            Add Note
          </button>
        )}
      </div>

      <table className="w-full bg-white shadow rounded">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="p-3">Title</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {notes.map((item) => (
            <tr key={item.id} className="text-center border-b">
              <td className="p-3">{item.title}</td>
              <td>{item.description}</td>

              <td>
                <button
                  onClick={() => editNote(item)}
                  className="bg-yellow-500 text-white px-4 py-1 rounded mr-2"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteNote(item.id)}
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