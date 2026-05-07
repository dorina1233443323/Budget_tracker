import { Routes, Route, Navigate } from 'react-router';
import { Login } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { AddTransaction } from "./pages/AddTransaction";
import { Transaction } from "./pages/Transaction";
import { EditTransaction } from "./pages/EditTransaction";
import { Statistics } from "./pages/Statistics"
import { ProtectedRoute } from "./components/ProtectedRoute";


function App() {
  return(
    <Routes>
      <Route path='/' element={<Login/>}></Route>
      <Route path='/dashboard' element={<ProtectedRoute><Dashboard/></ProtectedRoute>}></Route>
      <Route path='/add' element={<ProtectedRoute><AddTransaction/></ProtectedRoute>}></Route>
      <Route path='/transaction' element={<ProtectedRoute><Transaction/></ProtectedRoute>}></Route>
      <Route path='/statistisc' element={<ProtectedRoute><Statistics/></ProtectedRoute>}></Route>
      <Route path='/edit/:id' element={<ProtectedRoute><EditTransaction/></ProtectedRoute>}></Route>

      <Route path='*' element={<Navigate to="/dashboard" replace />}></Route>
    </Routes>
  )
}

export default App
