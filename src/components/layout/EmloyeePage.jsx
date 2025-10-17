import React, { useState } from 'react';
import { Link } from 'react-router-dom';


function EmployeePage() {
const [search, setSearch] = useState('');
const employees = [
{ id: 1, name: 'Ali Khan', department: 'IT', role: 'Developer', joinDate: '2023-02-10', status: 'Active' },
{ id: 2, name: 'Sara Ahmed', department: 'HR', role: 'Manager', joinDate: '2022-08-05', status: 'Inactive' }
];


return (
<div className="employee-list">
<div className="header">
<h2>Employee List</h2>
<input
type="text"
placeholder="Search by name..."
value={search}
onChange={(e) => setSearch(e.target.value)}
/>
<Link to="/employees/add" className="btn">Add Employee</Link>
</div>
<table>
<thead>
<tr>
<th>ID</th>
<th>Name</th>
<th>Department</th>
<th>Role</th>
<th>Joining Date</th>
<th>Status</th>
<th>Actions</th>
</tr>
</thead>
<tbody>
{employees.filter(emp => emp.name.toLowerCase().includes(search.toLowerCase())).map(emp => (
<tr key={emp.id}>
<td>{emp.id}</td>
<td><Link to={`/employees/${emp.id}`}>{emp.name}</Link></td>
<td>{emp.department}</td>
<td>{emp.role}</td>
<td>{emp.joinDate}</td>
<td>{emp.status}</td>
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
export default EmployeePage;