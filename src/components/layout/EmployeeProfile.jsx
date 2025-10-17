import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';


function EmployeeProfile() {
const { id } = useParams();
const navigate = useNavigate();
const employee = {
id: id,
name: 'Ali Khan',
role: 'Frontend Developer',
email: 'ali@example.com',
phone: '+92 300 1234567',
department: 'IT',
salary: '100,000 PKR',
attendance: '95%',
leaves: [
{ date: '2024-09-01', reason: 'Sick Leave' },
{ date: '2024-09-12', reason: 'Personal Work' }
]
};


return (
<div className="profile-container">
<button onClick={() => navigate('/employees')} className="btn-back">Back</button>
<div className="profile-card">
<img src="/default-profile.png" alt="Profile" className="profile-pic" />
<h2>{employee.name}</h2>
<p>{employee.role}</p>
<hr />
<p><strong>Email:</strong> {employee.email}</p>
<p><strong>Phone:</strong> {employee.phone}</p>
<p><strong>Department:</strong> {employee.department}</p>
<p><strong>Salary:</strong> {employee.salary}</p>
<p><strong>Attendance:</strong> {employee.attendance}</p>
<h3>Leave History</h3>
<ul>
{employee.leaves.map((leave, index) => (
<li key={index}>{leave.date} — {leave.reason}</li>
))}
</ul>
</div>
</div>
);
}
export default EmployeeProfile;