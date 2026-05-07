import { Navbar } from "../components/Navbar";
import { useTracker } from "../context/TrackerContext";

export function Dashboard() {
  const state = useTracker();
  const currUser = state.currUser;
  const transactions = currUser.transactions;

  const income = transactions
    .filter((t) => t.type === "Venit")
    .reduce((acc, currVal) => acc + Number(currVal.amount), 0);
    console.log(income)
  const expense = transactions
    .filter((t) => t.type === "Cheltuială")
    .reduce((acc, currVal) => acc + Number(currVal.amount), 0);
  const balance = income - expense;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar></Navbar>
      <main className="max-w-4xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Salut, <span className="text-red-600">{currUser.username}</span>!
          </h1>
          <p className="text-gray-500">
            Iată situația ta financiară de astăzi.
          </p>
        </div>
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-8 flex flex-col items-center justify-center text-center">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">
            Balanța totala
          </h2>
          <span
            className={`text-5xl font-black ${balance >= 0 ? "text-gray-900" : "text-red-600"}`}
          >
            {balance} <span className="text-2xl font-medium">MDL</span>
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                Venituri
              </p>
              <p className="text-2xl font-black text-emerald-600">
                +{income} MDL
              </p>
            </div>
            <div className="h-12 w-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 font-bold text-xl">
              ↑
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                Cheltuieli
              </p>
              <p className="text-2xl font-black text-red-600">
                -{expense.toLocaleString()} MDL
              </p>
            </div>
            <div className="h-12 w-12 bg-red-50 rounded-xl flex items-center justify-center text-red-600 font-bold text-xl">
              ↓
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
