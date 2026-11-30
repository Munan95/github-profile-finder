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
      }

      const data = await respons.json();
      setUser(data);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="flex justify-center items-center min-h-screen bg-gray-700/5">
        <div className="flex flex-col bg-white/90 p-8 rounded-xl">
          <div className="flex flex-col">

            <p className="text-3xl font-bold text-slate-800 mb-5">
              GitHub Profile Finder!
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
              className="my-2 px-50 py-3 text-white bg-slate-700 hover:bg-slate-800 transition-all duration-300"
            >
              Search
            </button>

            {error && <p className="text-rose-700 text-base mt-6">{error}</p>}

          </div>
        {user && (
            <>
              <div className="flex flex-col gap-2 mt-3">
                <div className="flex justify-center">
                  <img src={user.avatar_url} alt="Avater" className="w-25 rounded-full" />
                </div>
                <p className="text-2xl font-bold mb-2">{user.name || user.login}</p>
                <div className="flex flex-col gap-2 text-slate-700 text-base">
                <p className="">User name:{user.login}</p>
                <p className="">Website:{user.blog}</p>
                <p className="">Email:{user.email || "No email found!"}</p>
                <p className="">Bio:{user.bio || "No bio found!"}</p>
                <p className="">Followers:{user.followers}</p>
                <p className="">Following:{user.following}</p>
                <p className="">Public Repo:{user.public_repos}</p>
                <p className="">Location:{user.location}</p>
                <p className="">Company:{user.company}</p>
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