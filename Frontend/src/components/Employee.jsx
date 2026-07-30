import { useState, useEffect } from 'react';
import axios from 'axios';

function Employee() {

    const [empid, setEmpId] = useState(null);
    const [employee, setEmployee] = useState({
        empname: "",
        gender: "",
        mobile: "",
        email: "",
        designation: "",
        joiningDate: "",
        basicsalary: "",
        deptId: ""
    });

    const [employees, setEmployees] = useState([]);
    const [departments, setDepartments] = useState([]);

    useEffect(() => {
        loadEmployees();
        loadDepartments();
    }, []);

    const loadEmployees = async () => {
        const result = await axios.get('http://localhost:8080/employee');
        setEmployees(result.data);
    };

    const loadDepartments = async () => {
        const result = await axios.get('http://localhost:8080/department');
        setDepartments(result.data);
    };

    const handleChange = (e) => {
        setEmployee({ ...employee, [e.target.name]: e.target.value });
    };

    const saveEmployee = async (e) => {
        e.preventDefault();
        const employeeData = {
            empname: employee.empname,
            gender: employee.gender,
            mobile: employee.mobile,
            email: employee.email,
            designation: employee.designation,
            joiningDate: employee.joiningDate,
            basicsalary: employee.basicsalary,
            department: { deptid : employee.deptId }
        };
        
        if (empid === null) {
            await axios.post('http://localhost:8080/employee', employeeData);
            alert('Employee added successfully!');
        } else {
            await axios.put(`http://localhost:8080/employee/${empid}`, employeeData);
            alert('Employee updated successfully!');
        }

        clearForm();
        loadEmployees();
    };
          const editEmployee = (emp) => {
        setEmpId(emp.empid);
        setEmployee({
            empname: emp.empname,
            gender: emp.gender,
            mobile: emp.mobile,
            email: emp.email,
            designation: emp.designation,
            joiningDate: emp.joiningDate,
            basicsalary: emp.basicsalary,
            deptId: emp.department?.deptid || ""
        });
    };

    const deleteEmployee = async (id) => {

        if (!window.confirm('Are you sure you want to delete this employee?')) {
            return;
        }
        await axios.delete(`http://localhost:8080/employee/${id}`);
        loadEmployees();
    };

    const clearForm = () => {
        setEmpId(null);
        setEmployee({
            empname: "",
            gender: "",
            mobile: "",
            email: "",
            designation: "",
            joiningDate: "",
            basicsalary: "",
            deptId: ""
        });
    };

    return (
        <div className="container mt-4">
            <div className="card shadow mb-4">
                <div className="card-header bg-primary text-white">
                    <h3>Employee Management</h3>
                </div>
                <div className="card-body">

                    <form onSubmit={saveEmployee}>
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label>Employee Name</label>
                                <input type="text" name="empname" value={employee.empname} onChange={handleChange} className="form-control" required />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label>Gender</label>
                                <select name="gender" value={employee.gender} onChange={handleChange} className="form-control" required>
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                </select>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label>Mobile</label>
                                <input type="text" name="mobile" value={employee.mobile} onChange={handleChange} className="form-control" required />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label>Email</label>
                                <input type="email" name="email" value={employee.email} onChange={handleChange} className="form-control" required />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label>Designation</label>
                                <input type="text" name="designation" value={employee.designation} onChange={handleChange} className="form-control" required />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label>Joining Date</label>
                                <input type="date" name="joiningDate" value={employee.joiningDate} onChange={handleChange} className="form-control" required />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label>Basic Salary</label>
                                <input type="number" name="basicsalary" value={employee.basicsalary} onChange={handleChange} className="form-control" required />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label>Department</label>
                                <select name="deptId" value={employee.deptId} onChange={handleChange} className="form-control" required>
                                    <option value="">Select Department</option>
                                    {departments.map((dept) => (
                                        <option key={dept.deptid} value={dept.deptid}>
                                            {dept.deptname}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary">
                            {empid === null ? 'Save Employee' : 'Update Employee'}
                        </button>
                        <button type="button" className="btn btn-secondary ms-2" onClick={clearForm}>
                            Clear
                        </button>
                    </form>

                </div>
            </div>

            < div className="card shadow">
                <div className="card-header bg-secondary text-white">
                    <h4>Existing Employees</h4>
                </div>
                <div className="card-body">
                    <table className="table table-bordered">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Gender</th>
                                <th>Mobile</th>
                                <th>Email</th>
                            </tr>
                        </thead>
                        <tbody>
                            {employees.map((emp) => (
                                <tr key={emp.empid}>
                                    <td>{emp.empid}</td>
                                    <td>{emp.empname}</td>
                                    <td>{emp.gender}</td>
                                    <td>{emp.mobile}</td>
                                    <td>{emp.email}</td>
                                    <td>{emp.designation}</td>
                                    <td>{emp.basicsalary}</td>
                                    <td>{emp.department?.deptname}</td>
                                    <td>
                                        <button className="btn btn-warning" onClick={() => editEmployee(emp)}>Edit</button>
                                        <button className="btn btn-danger ms-2" onClick={() => deleteEmployee(emp.empid)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

        </div >
    );
}

export default Employee;

