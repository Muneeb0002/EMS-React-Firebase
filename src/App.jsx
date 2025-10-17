import './App.css';
import Signup from './components/forms/signup';
import Login from './components/forms/login';
import AppLayout from './components/layout/layout';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import EmployeePage from './components/layout/EmloyeePage';
import AddEmployee from './components/layout/AddEmployee';
import EmployeeProfile from './components/layout/EmployeeProfile';
import DepartmentList from './components/Department/DepartmentList';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>

          {/* 🔹 Public Routes */}
          <Route path="/" element={<Signup />} />
          <Route path="/login" element={<Login />} />

          {/* 🔹 Dashboard Layout Parent Route */}
          <Route path="/dashboard" element={<AppLayout />}>
            {/* 👇 Nested routes (dashboard ke andar outlet me render honge) */}
            <Route index element={<h2>Welcome to the Dashboard!</h2>} />
            <Route path="employeePage" element={<EmployeePage />} />
            <Route path="employeeAdd" element={<AddEmployee />} />
            <Route path="employeeProfile" element={<EmployeeProfile />} />
            <Route path='departmentlist' element={<DepartmentList/>}/>
          </Route>

        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
