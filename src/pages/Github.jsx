import { useState } from "react";

export default function Github() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const getProfile = async () => {
    if (!username) {
      alert("Please enter GitHub username");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`https://api.github.com/users/${username}`);

      if (!response.ok) {
        alert("User not found");
        setUser(null);
        setLoading(false);
        return;
      }

      const data = await response.json();
      setUser(data);
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="p-8">

      <h1 className="text-4xl font-bold mb-6">
        GitHub Profile Finder
      </h1>

      <div className="bg-white shadow-lg rounded-xl p-6">

        <input
          type="text"
          placeholder="Enter GitHub Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border p-3 rounded-lg w-full mb-4"
        />

        <button
          onClick={getProfile}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Search
        </button>

      </div>

      {loading && (
        <h2 className="text-xl mt-6">Loading...</h2>
      )}

      {user && (

        <div className="bg-white mt-8 shadow-xl rounded-xl p-8">

          <img
            src={user.avatar_url}
            alt=""
            className="w-36 h-36 rounded-full mx-auto"
          />

          <h2 className="text-3xl font-bold mt-4 text-center">
            {user.name}
          </h2>

          <p className="text-center text-gray-500">
            @{user.login}
          </p>

          <p className="text-center mt-3">
            {user.bio}
          </p>

          <div className="grid grid-cols-2 gap-6 mt-8">

            <div className="bg-blue-100 p-5 rounded-lg text-center">
              <h3 className="font-bold text-xl">
                Followers
              </h3>
              <p>{user.followers}</p>
            </div>

            <div className="bg-green-100 p-5 rounded-lg text-center">
              <h3 className="font-bold text-xl">
                Following
              </h3>
              <p>{user.following}</p>
            </div>

            <div className="bg-purple-100 p-5 rounded-lg text-center">
              <h3 className="font-bold text-xl">
                Repositories
              </h3>
              <p>{user.public_repos}</p>
            </div>

            <div className="bg-yellow-100 p-5 rounded-lg text-center">
              <h3 className="font-bold text-xl">
                Location
              </h3>
              <p>{user.location || "Not Available"}</p>
            </div>

          </div>

        </div>

      )}

    </div>
  );
}