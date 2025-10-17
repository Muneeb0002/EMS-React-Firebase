import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


function AddEmployee() {
const navigate = useNavigate();
const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', salary: '', department: '', role: '' });


const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
const handleSubmit = (e) => {
e.preventDefault();
console.log('Employee Added:', form);
navigate('/employees');
};


return (
<div className="form-container">
<h2>Add New Employee</h2>
<form onSubmit={handleSubmit}>
<input type="text" name="name" placeholder="Full Name" onChange={handleChange} required />
<input type="email" name="email" placeholder="Email" onChange={handleChange} required />
<input type="text" name="phone" placeholder="Phone" onChange={handleChange} required />
<input type="text" name="address" placeholder="Address" onChange={handleChange} />
<input type="number" name="salary" placeholder="Salary" onChange={handleChange} />


<select name="department" onChange={handleChange}>
<option value="">Select Department</option>
<option value="IT">IT</option>
<option value="HR">HR</option>
</select>


<select name="role" onChange={handleChange}>
<option value="">Select Role</option>
<option value="Developer">Developer</option>
<option value="Manager">Manager</option>
</select>


<div className="buttons">
<button type="submit">Save</button>
<button type="button" onClick={() => navigate('/employees')}>Cancel</button>
</div>
</form>
</div>
);
}
export default AddEmployee;