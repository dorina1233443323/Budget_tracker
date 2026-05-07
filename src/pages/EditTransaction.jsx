import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { useTracker, useTrackerDispatch } from "../context/TrackerContext";
import { categories } from "../data/categories.json";
import { useParams,useNavigate } from "react-router";

export function EditTransaction() {
  const { id } = useParams();
  const navigate = useNavigate();

  const state = useTracker();
  const transaction = state.currUser.transactions.find(t => String(t.id) === String(id))
  const dispatch = useTrackerDispatch();

  const [title, setTitle] = useState(transaction?.title || '');
  const [amount, setAmount] = useState(transaction?.amount || '');
  const [type, setType] = useState(transaction?.type || 'Venit');
  const [category, setCategory] = useState(transaction?.category || 'Toate');
  const [err, setErr] = useState();

  function handleChange(e, set) {
    set(e.target.value);
    if (err) setErr("");
  }

  function handleAdd() {
    if (!title || !amount || !category || category === "select") {
      setErr("Toate datele trebuie completate");
      return;
    }
    const transactionData = {
      id: Number(id),
      title: title,
      amount: Number(amount),
      type: type,
      category: category,
    };
    console.log(transactionData);
    console.log(state);
    setTitle("");
    setAmount("");
    setType("Venit");
    setCategory("select");
    console.log(transactionData)
    dispatch({ type: "EDIT_TRANSACTION", data: transactionData });
    navigate('/transaction');
  }
  const labetStyle = "text-sm font-semibold text-red-900";
  const inputStyle =
    "px-4 py-2 border border-red-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all";
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar></Navbar>

      <div className="max-w-md mx-auto mt-12 p-8 bg-white rounded-2xl shadow-xl border border-red-100">
        <h2 className="text-2xl font-bold text-red-900 mb-6 text-center">
          Adaugă Tranzacție
        </h2>

        <div className="flex flex-col gap-5">
          <label htmlFor="tilte" className={labetStyle}>
            Denumirea Tranzacției
          </label>
          <input
            value={title}
            onChange={(e) => handleChange(e, setTitle)}
            name="title"
            id="title"
            type="text"
            placeholder="E.g. Distractii"
            className={inputStyle}
          />

          <label htmlFor="amount" className={labetStyle}>
            Suma Tranzactiei
          </label>
          <input
            value={amount}
            onChange={(e) => handleChange(e, setAmount)}
            name="amount"
            type="number"
            id="number"
            placeholder="E.g. 100MDL"
            className={inputStyle}
            min={0}
          />

          <label htmlFor="type" className={labetStyle}>
            Tipul Tranzactiei
          </label>
          <select
            name="type"
            id="type"
            value={type}
            onChange={(e) => handleChange(e, setType)}
            id="type"
            className={inputStyle}
          >
            <option value="Venit">Venit</option>
            <option value="Cheltuială">Cheltuială</option>
          </select>

          <select
            name="type"
            id="type"
            value={category}
            onChange={(e) => handleChange(e, setCategory)}
            id="type"
            className={inputStyle}
          >
            <option value="select">Selecteaza categoria</option>
            {categories.map((c) => (
              <option key={c.id} value={c.type}>
                {c.type}
              </option>
            ))}
          </select>

          {err && (
            <p className="text-red-600 text-sm font-semibold mt-2">{err}</p>
          )}

          <button
            onClick={handleAdd}
            className="mt-4 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg shadow-md hover:shadow-lg transition-all active:transform active:scale-95"
          >
            Salvează editările
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditTransaction;