function ProfileCard({ userData }) {
  return (
    <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-md text-center">
      <img
        src={userData.avatar_url}
        alt={userData.name}
        className="w-32 h-32 rounded-full mx-auto border-4 border-blue-500"
      />

      <h2 className="text-2xl font-bold mt-4">
        {userData.name || userData.login}
      </h2>

      <p className="text-gray-500 mt-2">
        {userData.bio || "No bio available"}
      </p>

      <div className="flex justify-around mt-6">
        <div>
          <h3 className="font-bold text-lg">
            {userData.followers}
          </h3>
          <p className="text-gray-500">Followers</p>
        </div>

        <div>
          <h3 className="font-bold text-lg">
            {userData.following}
          </h3>
          <p className="text-gray-500">Following</p>
        </div>

        <div>
          <h3 className="font-bold text-lg">
            {userData.public_repos}
          </h3>
          <p className="text-gray-500">Repos</p>
        </div>
      </div>

      <a
        href={userData.html_url}
        target="_blank"
        rel="noreferrer"
        className="inline-block mt-6 bg-black text-white px-4 py-2 rounded-lg hover:opacity-90"
      >
        View GitHub Profile
      </a>
    </div>
  );
}

export default ProfileCard;