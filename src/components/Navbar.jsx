import { Link } from "react-router";
import { useTrackerDispatch } from "../context/TrackerContext";

export function Navbar() {
    const dispatch = useTrackerDispatch();
    const linkStyle = "relative hover:text-red-400 transition-colors duration-300 font-semibold group"
    const linkSpan = "absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full"
    return (
    <nav className="flex items-center justify-between px-8 py-4 bg-red-950 text-white shadow-xl border-b border-red-800">
      <div className="text-xl font-black tracking-wider uppercase">
        Budget<span className="text-red-500"> Tracker</span>
      </div>
      <Link to="/dashboard" className={linkStyle}>Dashboard <span className={linkSpan}></span></Link>
      <Link to="/add" className={linkStyle}>Adaugă Tranzacție <span className={linkSpan}></span></Link>
      <Link to="/transaction" className={linkStyle}>Tranzacții <span className={linkSpan}></span></Link>
      <Link to="/statistisc" className={linkStyle}>Statistici <span className={linkSpan}></span></Link>
      <Link to="/" onClick={() => dispatch({type:'LOGOUT'})} className={linkStyle}>Logout <span className={linkSpan}></span></Link>
    </nav>
  );
}

export default Navbar;
