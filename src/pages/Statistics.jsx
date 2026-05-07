import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);
import { Pie, Bar } from "react-chartjs-2";
import { useTracker } from "../context/TrackerContext";
import { Navbar } from "../components/Navbar";
import  {categories}  from "../data/categories.json"

export function Statistics() {
  const state = useTracker();
  const expenseTransactions = state.currUser.transactions.filter(t => t.type === 'Cheltuială');
  const transactions = state.currUser.transactions;
  const pieChartLabels = categories.map((c) => c.type);
  const pieChartDataValues = pieChartLabels.map(label => {
    return expenseTransactions.filter(t => t.category === label).reduce((acc, currVal) => acc + Number(currVal.amount), 0);
  });
  const barLabels = ["Venit", 'Cheltuială'];

  const barChartDataValues = barLabels.map(label => {
    return transactions.filter(t => t.type === label).reduce((acc, currVal) => acc + Number(currVal.amount), 0)
  })
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar></Navbar>
      <main className="max-w-5xl mx-auto p-6">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold text-slate-800">Analiză Financiară</h1>
          <p className="text-slate-500 mt-2">Distribuția cheltuielilor pe categorii</p>
        </header>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex justify-center ">
            <Pie
                data={{
                labels: pieChartLabels,
                datasets: [
                    {
                        label: "Suma (MDL)",
                        data: pieChartDataValues,
                        backgroundColor: [
                        '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
                        '#FF9F40', '#C9CBCF', '#8AC926', '#1982C4', '#6A4C93'
                        ],
                    }
                ],
                }}
            ></Pie>
        </div>
        <p className="mb-8 text-center text-slate-500 mt-2">Venit VS Cheltuieli</p>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex justify-center h-125">
            <Bar
                data={{
                labels: ["Venit", 'Cheltuială'],
                datasets: [
                    {
                        label: 'Suma (MDL)',
                        data: barChartDataValues,
                        backgroundColor: ['#36A2EB', '#FF6384']
                    }
                ],
                }}
            ></Bar>
        </div>
      </main>
    </div>
  );
}

export default Statistics;
