import { useState, useEffect } from 'react';
import axios from 'axios';

function Department() {

  const [deptid, setDeptId] = useState(null);
  const [deptname, setDeptName] = useState('');
  const [location, setLocation] = useState('');
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    loadDepartments();
  }, []);

  const loadDepartments = async () => {
    try{
    const result = await axios.get('http://localhost:8080/department');
    setDepartments(result.data);
    } catch (error) {
        console.log(error);
    }
  };

  const saveDepartment = async (e) => {
    e.preventDefault();
    const department = {deptname, location};
    try {

        if (deptid === null) {
            await axios.post('http://localhost:8080/department', department);
            alert('Department added successfully!');
        } else {
            await axios.put(`http://localhost:8080/department/${deptid}`, department);
            alert('Department updated successfully!');
        }

        clearForm();
        loadDepartments();
    } catch (error) {
        console.log(error);
    }
  };

  const editDepartment = (dept) => {
    setDeptId(dept.deptid);
    setDeptName(dept.deptname);
    setLocation(dept.location);
  };

  const deleteDepartment = async (id) => {
    if (!window.confirm('Are you sure you want to delete this department?')) {
      return;
    }

    try {
        await axios.delete(`http://localhost:8080/department/${id}`);
        loadDepartments();
    } catch (error) {
        console.log(error);
    }
  };

  const clearForm = () => {
    setDeptId(null);
    setDeptName('');
    setLocation('');
  };

  return (
    <div className="container">
      <h2 className="my-4">Department Management</h2>
      <form onSubmit={saveDepartment} className="mb-4">
        <div className="mb-3">
          <label className="form-label">Department Name</label>
          <input type="text" className="form-control" value={deptname} onChange={(e) => setDeptName(e.target.value)} required />
        </div>
        <div className="mb-3">
            <label className="form-label">Location</label>
            <input type="text" className="form-control" value={location} onChange={(e) => setLocation(e.target.value)} required />
        </div>
        <button type="submit" className="btn btn-primary"> {deptid === null ? "Save" : "Update"}</button>
        <button type="button" className="btn btn-secondary ms-2" onClick={clearForm}>Clear</button>
      </form> 

    <div className="card p-3">
        <h5>Existing Departments</h5>

        <table className="table table-bordered mt-3">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Location</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {departments.map((dept) => (
                    <tr key={dept.deptid}>
                        <td>{dept.deptid}</td>
                        <td>{dept.deptname}</td>
                        <td>{dept.location}</td>
                        <td>
                            <button className="btn btn-warning" onClick={() => editDepartment(dept)}>Edit</button>
                            <button className="btn btn-danger" onClick={() => deleteDepartment(dept.deptid)}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
    </div>
  );
}       

export default Department;