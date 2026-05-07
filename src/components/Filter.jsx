import { categories } from "../data/categories.json";
export function Filter({onClick, query, type, sort, category, setQuery, setType, setCategory, setSort}) {
    return (
      <div className="flex flex-col md:flex-row items-end gap-4 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <div className="flex flex-1 flex-col gap-2">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
            Caută tranzacția
          </p>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-white border border-gray-200 text-slate-900 px-5 py-3 rounded-2xl shadow-sm outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/10 hover:border-gray-300"
          />
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
            Filtrează după tip
          </p>
          <select
            name="filter"
            id="filter"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full bg-slate-50 border border-gray-200 text-slate-700 py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-white transition-all appearance-none cursor-pointer"
          >
            <option value="Toate">Toate</option>
            <option value="Venit">Venit</option>
            <option value="Cheltuială">Cheltuială</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
            Alege categoria
          </p>
          <select
            name="cat"
            id="cat"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-slate-50 border border-gray-200 text-slate-700 py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-white transition-all appearance-none cursor-pointer"
          >
            <option value="Toate">Toate</option>
            {categories.map((c) => (
              <option key={c.id} value={c.type}>
                {c.type}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
            Sortează
          </p>
          <select
            name="sort"
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-full bg-slate-50 border border-gray-200 text-slate-700 py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-white transition-all appearance-none cursor-pointer"
          >
            <option value="Toate">Toate</option>
            <option value="increment">Preț Crescător</option>
            <option value="decrement">Preț Descrescător</option>
          </select>
        </div>
        <button
            onClick={onClick}
            className="mt-4 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg shadow-md hover:shadow-lg transition-all active:transform active:scale-95 p-2.5"
          >
            Resetează
          </button>
      </div>
    );
  }

export default Filter;