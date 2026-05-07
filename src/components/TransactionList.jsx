import { useMemo, useState } from "react";
import { useTracker, useTrackerDispatch } from "../context/TrackerContext";
import { Filter } from "./Filter";
import { Item } from "./Item"

export function TransactionList() {
  const state = useTracker();
  const transactions = state.currUser.transactions;
  const dispatch = useTrackerDispatch();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("Toate");
  const [sort, setSort] = useState("Toate");
  const [category, setCategory] = useState("Toate");

  const filteredTransactions = useMemo(() => {
    const getType =
    type !== "Toate" || !type
      ? transactions.filter((t) => t.type === type)
      : transactions;
  const sorted =
    sort !== "Toate" || !sort
      ? sort === "increment"
        ? getType.sort((a, b) => Number(a.amount) - Number(b.amount))
        : getType.sort((a, b) => Number(b.amount) - Number(a.amount))
      : getType;

  const categorised =
    category !== "Toate" || !category
      ? sorted.filter((t) => t.category === category)
      : sorted;

  const final = categorised.filter((t) =>
    t.title.toLowerCase().includes(query.toLowerCase()),
  );
    return final;

  }, [category, query, sort, transactions, type])

  function reset() {
   setQuery("");
   setType("Toate");
   setSort("Toate");
   setCategory("Toate");
  }
  
  if (transactions.length === 0) {
    return (
      <div className="text-center py-10 bg-white rounded-2xl border-2 border-dashed border-gray-100 mt-6">
        <p className="text-gray-400 font-medium">
          Nu există tranzacții înregistrate.
        </p>
      </div>
    );
  }
  return(
    <>
      <Filter query={query} type={type} sort={sort} category={category} setQuery={setQuery} setCategory={setCategory} setType={setType} setSort={setSort} onClick={reset}></Filter>
      <Item list={filteredTransactions} dispatch={dispatch}></Item>
    </>
  )
}

export default TransactionList;
