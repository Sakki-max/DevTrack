const API = "http://localhost:3000";

export const getData = async (endpoint) => {
  const response = await fetch(`${API}/${endpoint}`);
  return await response.json();
};

export const addData = async (endpoint, data) => {
  const response = await fetch(`${API}/${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return await response.json();
};

export const updateData = async (endpoint, id, data) => {
  const response = await fetch(`${API}/${endpoint}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return await response.json();
};

export const deleteData = async (endpoint, id) => {
  const response = await fetch(`${API}/${endpoint}/${id}`, {
    method: "DELETE",
  });

  return await response.json();
};