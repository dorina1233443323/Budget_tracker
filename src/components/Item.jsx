import { memo } from "react";
import { useNavigate } from "react-router";

export const Item = memo(function Item({list, dispatch}) {
  const  navigate = useNavigate();
    if (list.length === 0) {
      return (
        <div className="flex flex-col gap-4 mt-6">
          <div className="text-center py-10 bg-white rounded-2xl border-2 border-dashed border-gray-100">
            <p className="text-gray-400 font-medium">
              Nu există tranzacții care corespund filtrelor.
            </p>
          </div>
        </div>
      );
    }
    return (
      <div className="flex flex-col gap-4 mt-6">
        {list.map((t) => (
          <div
            key={t.id}
            className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-4">
              <div
                className={`w-2 h-10 rounded-full ${t.type === "Venit" ? "bg-emerald-500" : "bg-red-500"}`}
              ></div>
              <div>
                <p className="font-bold text-slate-900 text-lg leading-tight">
                  {t.title}
                </p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">
                  {t.category}
                </p>
              </div>
              <div>
                <div className="text-right">
                  <p
                    className={`text-xl font-black ${t.type === "Venit" ? "text-emerald-600" : "text-red-600"}`}
                  >
                    {t.type === "add" ? "+" : "-"}
                    {t.amount} <span className="text-sm">MDL</span>
                  </p>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">
                    {t.type}
                  </p>
                </div>
              </div>
              <button
                className="p-2 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                title="Șterge Tranzacția"
                onClick={() =>
                  dispatch({ type: "DELETE_TRANSACTION", id: t.id })
                }
              >
                Șterge Tranzacția
              </button>
              <button
                className="p-2 text-slate-300 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all"
                title="Editează Tranzacția"
                onClick={() => navigate(`/edit/${t.id}`)}
              >
                Editează Tranzacția
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  })

export default Item;