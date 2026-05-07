import { Navbar } from "../components/Navbar";
import { TransactionList } from "../components/TransactionList";

export function Transaction() {
  return (
    <>
      <Navbar></Navbar>
      <TransactionList></TransactionList>
    </>
  );
}

export default Transaction;
