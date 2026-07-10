import { useEffect, useState } from "react";

export default function Goals() {
  const API = "http://localhost:3000/goals";

  const [task, setTask] = useState("");
  const [goals, setGoals] = useState([]);

  useEffect(() => {
    getGoals();
  }, []);

  const getGoals = async () => {
    const response = await fetch(API);
    const data = await response.json();
    setGoals(data);
  };

  const addGoal = async () => {
    if (!task) {
      alert("Enter Goal");
      return;
    }

    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        task,
        completed: false,
      }),
    });

    setTask("");
    getGoals();
  };

  const deleteGoal = async (id) => {
    await fetch(API + "/" + id, {
      method: "DELETE",
    });

    getGoals();
  };

  const toggleGoal = async (goal) => {
    await fetch(API + "/" + goal.id, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...goal,
        completed: !goal.completed,
      }),
    });

    getGoals();
  };

  return (
    <div className="p-8">

      <h1 className="text-4xl font-bold mb-6">
        Daily Goals
      </h1>

      <div className="flex gap-4 mb-8">

        <input
          type="text"
          placeholder="Enter Goal..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="border p-3 rounded w-full"
        />

        <button
          onClick={addGoal}
          className="bg-blue-600 text-white px-6 rounded"
        >
          Add
        </button>

      </div>

      <div className="space-y-4">

        {goals.map((goal) => (

          <div
            key={goal.id}
            className="flex justify-between items-center bg-white shadow rounded p-4"
          >

            <div className="flex items-center gap-3">

              <input
                type="checkbox"
                checked={goal.completed}
                onChange={() => toggleGoal(goal)}
              />

              <span
                className={
                  goal.completed
                    ? "line-through text-gray-500"
                    : ""
                }
              >
                {goal.task}
              </span>

            </div>

            <button
              onClick={() => deleteGoal(goal.id)}
              className="bg-red-600 text-white px-4 py-2 rounded"
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}