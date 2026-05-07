import { useState } from "react";
import { useTracker, useTrackerDispatch } from "../context/TrackerContext";
import { useNavigate } from "react-router";

export function Login() {
  const state = useTracker();
  const dispatch = useTrackerDispatch();
  const navigate = useNavigate();
  const [text, setText] = useState("");
  const [err, setErr] = useState();

  function handleLogin() {
    if (!text.trim()) {
      setErr("Username-ul nu poate fi gol.");
      return;
    }
    {
      dispatch({ type: "SET_USERNAME", username: text });
      navigate("/dashboard");
    }
    console.log(state.currUser.username);
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md p-10 bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter italic">
            BUDGET <span className="text-red-600">TRACKER</span>
          </h1>
          <h3 className="text-gray-500 font-bold tracking-widest uppercase text-xs mt-2">
            Înregistrare
          </h3>
        </div>

        <div className="space-y-6">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-gray-400 uppercase ml-1">
              Utilizator
            </label>
            <input
              type="text"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                if (err) setErr("");
              }}
              placeholder="Numele tau..."
              className="w-full bg-gray-50 border border-gray-200 text-gray-900 px-5 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-white transition-all placeholder:text-gray-400 shadow-sm"
            />
          </div>
          {err && (
            <p className="text-red-600 text-sm font-semibold mt-2">{err}</p>
          )}
          <button
            className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-4 rounded-2xl shadow-lg shadow-red-200 transition-all active:scale-[0.97] uppercase tracking-widest text-sm"
            onClick={() => handleLogin()}
          >
            Intră în cont
          </button>
        </div>

        <p className="mt-8 text-center text-gray-400 text-xs font-medium">
          Control total asupra finanțelor tale.
        </p>
      </div>
    </div>
  );
}

export default Login;
