import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './DepartmentList.css'; // 👈 External CSS import

function DepartmentList() {
    const [search, setSearch] = useState('');

    const departments = [
        { id: 1, dname: 'IT', hod: 'Ali Khan', temployee: 86, description: 'Handles all IT operations', status: 'Active' },
        { id: 2, dname: 'HR', hod: 'Sara Ahmed', temployee: 12, description: 'Manages recruitment and employees', status: 'Inactive' }
    ];

    return (
        <div className="department-container">
            <div className="header">
                <h2>Department List</h2>
                <div className="actions">
                    <input
                        type="text"
                        placeholder="Search department..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <Link to="/department/add" className="btn">+ Add Department</Link>
                </div>
            </div>

            <table className="department-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Department Name</th>
                        <th>HOD</th>
                        <th>Total Employees</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {departments
                        .filter(dep => dep.dname.toLowerCase().includes(search.toLowerCase()))
                        .map(dep => (
                            <tr key={dep.id}>
                                <td>{dep.id}</td>
                                <td><Link to={`/department/${dep.id}`}>{dep.dname}</Link></td>
                                <td>{dep.hod}</td>
                                <td>{dep.temployee}</td>
                                <td>{dep.description}</td>
                                <td className={dep.status === 'Active' ? 'status-active' : 'status-inactive'}>
                                    {dep.status}
                                </td>
                                <td>
                                    <button className="btn-edit">Edit</button>
                                    <button className="btn-delete">Delete</button>
                                </td>
                            </tr>
                        ))}
                </tbody>
            </table>
        </div>
    );
}

export default DepartmentList;
