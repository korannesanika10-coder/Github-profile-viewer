import { useState } from "react";
import ProfileCard from "./ProfileCard";

function App() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!username.trim()) {
      setError("Please enter a GitHub username");
      return;
    }

    setLoading(true);
    setError("");
    setUserData(null);

    try {
      const response = await fetch(
        `https://api.github.com/users/${username}`
      );

      if (!response.ok) {
        throw new Error("User not found");
      }

      const data = await response.json();
      setUserData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 flex flex-col items-center justify-center p-4">
    <h1 className="text-4xl font-bold text-white mb-8">
      GitHub Profile Viewer
    </h1>

    <div className="bg-white p-6 rounded-xl shadow-lg flex gap-2">
      <input
        type="text"
        placeholder="Enter GitHub username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="border p-2 rounded-lg w-64 outline-none"
      />

      <button
        onClick={handleSearch}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        Search
      </button>
    </div>

    {loading && (
      <p className="text-white mt-4">
        Loading...
      </p>
    )}

    {error && (
      <p className="text-red-200 mt-4">
        {error}
      </p>
    )}

    <div className="mt-8">
      {userData && (
        <ProfileCard userData={userData} />
      )}
    </div>
  </div>
);
}

export default App;