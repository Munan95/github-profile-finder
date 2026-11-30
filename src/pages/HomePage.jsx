import { useState } from "react";
import { Bounce, toast } from "react-toastify";

const HomePage = () => {
  const [userName, setUserName] = useState("");
  const [user, setUser] = useState("");
  const [error, setError] = useState("");

  const searchUser = async () => {
    if (userName == "") {
      toast.error('Please, enter github user name!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
      return;
    }
    setError("");
    setUser(null);

    try {
      const respons = await fetch(`https://api.github.com/users/${userName}`);

      if (!respons.ok) {
        toast.error('User not found!', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });
        setError("User not found!");
        setUser(null);
        return;
      }

      const data = await respons.json();
      setUser(data);

    } catch (error) {
      console.log(error);
    }
  };
  //console.log(user);

  return (
    <>
      <div className="flex justify-center items-center min-h-screen bg-gray-700/5">
        <div className="flex flex-col bg-white/90 p-8 rounded-xl mt-5">
          <div className="flex flex-col">

            <p className="text-4xl font-bold text-slate-800">
              🐙 GitHub Profile Finder
            </p>

            <p className="text-xs text-slate-600 my-4">
              Enter a GitHub username to view their profile, repositories, events, and commits.
            </p>

            <input
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              type="text"
              className="flex border-2 border-slate-200 my-2 py-1.5 pl-2 pr-50"
              placeholder="Enter a github user name..."
            />

            <button
              onClick={searchUser}
              className="my-2 px-50 py-3 text-white bg-slate-800 hover:bg-slate-900 transition-all duration-300"
            >
              Search
            </button>

            {error && <p className="text-rose-700 text-base mt-6">{error}</p>}

          </div>
        {user && (
            <>
              <div className="flex flex-col gap-2 mt-3">
                <div className="flex justify-center">
                  <img src={user.avatar_url} alt="" className="w-25 rounded-full" />
                </div>

                <p className="text-2xl font-semibold mb-2">{user.name || user.login}</p>

                <div className="flex flex-col gap-2 text-slate-700 text-base">

                  <p className=""><span className="font-semibold">Username:</span> {user.login}</p>
                  <div className="w-140">
                    <p className="wrap-break-word"><span className="font-semibold">Bio:</span> {user.bio || "None"}</p>
                  </div>

                  <p className="">
                    📅 <span className="font-semibold">Joined GitHub:</span>{" "}
                    {new Date(user.created_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>

                  <a className="" href={user.blog || "None"}>
                    🌐 <span className="font-semibold">Website/Blog:</span>{" "}<span className="text-sky-700 hover:underline">{user.blog}</span>
                  </a>
                  <p className="">📧 <span className="font-semibold">Email:</span>{" "}{user.email || "None"}</p>
                  <p className="">🐦 <span className="font-semibold">X:</span>{" "}{user.twitter_username || "None"}</p>

                  <p className="">
                    <span className="font-semibold">Hireable:</span>{" "}{user.hireable || "Not hireable or info hidden"}
                  </p>

                  <div className="flex flex-row gap-6">
                    <div className="flex flex-col items-center gap-1">
                      <p className="font-semibold">Repos</p>
                      <p className="">{user.public_repos}</p>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <p className="font-semibold">Followers</p>
                      <p className="">{user.followers}</p>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <p className="font-semibold">Following</p>
                      <p className="">{user.following}</p>
                    </div>
                  </div>

                  <p className="">📍<span className="font-semibold">Location:</span>{" "}{user.location || "None"}</p>
                  <p className="">🏢<span className="font-semibold">Company:</span>{" "}{user.company || "None"}</p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  )
};

export default HomePage;