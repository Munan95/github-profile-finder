
const HomePage = () => {
  return (
    <>
      <div className="flex justify-center items-center min-h-screen bg-gray-700/5">
        <div className="flex flex-col items-center bg-white/90 px-9 py-12 rounded-xl">

          <p className="text-3xl font-bold text-slate-800 mb-5">
              GitHub Profile Finder!
          </p>

          <input 
            type="text" 
            className="border-2 border-slate-200 my-2 p-2 w-110" 
            placeholder="Enter a github user name..." 
          />

          <button className="my-2 px-4 py-3 w-110 text-white bg-slate-700 hover:bg-slate-800 transition-all duration-300">
              Search
          </button>

        </div>
      </div>
    </>
  )
};

export default HomePage;