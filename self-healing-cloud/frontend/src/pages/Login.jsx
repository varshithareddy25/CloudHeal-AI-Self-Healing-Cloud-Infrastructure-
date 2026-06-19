function Login({ setIsLoggedIn }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020817]">

      <div className="bg-slate-900 p-10 rounded-3xl w-[400px] border border-cyan-500 shadow-2xl">

        <h1 className="text-4xl font-bold text-cyan-400 text-center mb-8">
          CloudHeal AI
        </h1>

        <input
          type="text"
          placeholder="Username"
          className="w-full p-4 rounded-xl bg-slate-800 text-white outline-none mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-4 rounded-xl bg-slate-800 text-white outline-none mb-6"
        />

        <button
          onClick={() => setIsLoggedIn(true)}
          className="w-full bg-cyan-500 hover:bg-cyan-600 transition-all duration-300 p-4 rounded-xl font-bold text-white"
        >
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;