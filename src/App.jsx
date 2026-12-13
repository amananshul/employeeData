import { Navigate, NavLink, Route, Routes } from 'react-router-dom'
import AddEmployee from './pages/AddEmployee'
import EmployeeList from './pages/EmployeeList'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Employee Management Dashboard</h1>
        <nav className="app-nav">
          <NavLink to="/employees">Employees</NavLink>
          <NavLink to="/employees/add">Add Employee</NavLink>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Navigate to="/employees" replace />} />
        <Route path="/employees" element={<EmployeeList />} />
        <Route path="/employees/add" element={<AddEmployee />} />
      </Routes>
    </div>
  )
}

export default App
