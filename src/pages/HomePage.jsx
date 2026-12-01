import { useState } from "react";
import { Bounce, toast } from "react-toastify";
import ProfileModal from "../components/ProfileModal";

const toastOptions = {
  position: "top-right",
  autoClose: 4000,
  pauseOnHover: true,
  theme: "light",
  transition: Bounce,
};

const HomePage = () => {
  const [userName, setUserName] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchUser = async (e) => {
    e?.preventDefault();
    const name = userName.trim();

    if (!name) {
      toast.error("Please, enter github user name!", toastOptions);
      return;
    }

    setError("");
    setUser(null);
    setLoading(true);

    try {
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(name)}`);

      if (res.status === 404) {
        setError("User not found!");
        toast.error("User not found!", toastOptions);
        return;
      }
      if (res.status === 403 || res.status === 429) {
        setError("GitHub rate limit reached. Please try again later.");
        toast.error("GitHub rate limit reached. Please try again later.", toastOptions);
        return;
      }
      if (!res.ok) {
        // 403 usually means the GitHub API rate limit was hit
        throw new Error(`GitHub returned ${res.status}`);
      }

      setUser(await res.json()); // this opens the modal
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
      toast.error("Something went wrong. Please try again.", toastOptions);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-700/5 p-4">
      <form
        onSubmit={searchUser}
        className="flex w-full max-w-md flex-col rounded-xl bg-white/90 p-8 shadow-md"
      >
        <h1 className="text-3xl font-bold text-slate-800">🐙 GitHub Profile Finder</h1>

        <p className="my-4 text-xs text-slate-600">
          Enter a GitHub username to view their profile.
        </p>

        <input
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          type="text"
          aria-label="GitHub username"
          className="my-2 rounded border-2 border-slate-200 py-1.5 pl-2 pr-2"
          placeholder="Enter a github user name..."
        />

        <button
          type="submit"
          disabled={loading}
          className="my-2 bg-slate-800 py-3 text-white transition-all duration-300 hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Searching..." : "Search"}
        </button>

        {error && <p className="mt-4 text-base text-rose-700">{error}</p>}
      </form>

      {user && <ProfileModal user={user} onClose={() => setUser(null)} />}
    </div>
  );
};

export default HomePage;