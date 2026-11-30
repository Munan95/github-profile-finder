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
        <div className="flex flex-col items-center bg-white/90 px-9 py-12 rounded-xl">

          <p className="text-3xl font-bold text-slate-800 mb-5">
            GitHub Profile Finder!
          </p>

          <input
            value={userName}
            onChange={(e)=> setUserName(e.target.value)} 
            type="text" 
            className="border-2 border-slate-200 my-2 p-2 w-110" 
            placeholder="Enter a github user name..." 
          />

          <button
            onClick={searchUser}
            className="my-2 px-4 py-3 w-110 text-white bg-slate-700 hover:bg-slate-800 transition-all duration-300"
          >
            Search
          </button>

          {error && <p className="text-rose-700 text-base mt-6">{error}</p>}

        </div>
      </div>
    </>
  )
};

export default HomePage;