import { useState, useEffect } from 'react';
import axios from 'axios';

function Attendance() {

    const [employees, setEmployees] = useState([]);
    const [attendanceList, setAttendanceList] = useState([]);
    const [error, setError] = useState(null);

    const [attendance, setAttendance] = useState({
        empId: "",
        attendanceDate: "",
        status: "Present"
    });

    useEffect(() => {
        loadEmployees();
        loadAttendance();
    }, []);

    const loadEmployees = async () => {
        try {
            const response = await axios.get('http://localhost:8080/employee');
            setEmployees(response.data);
            setError(null);
        } catch (err) {
            console.error(err);
            setError('Unable to load employees. Make sure the backend is running and the API is available.');
        }
    };

    const loadAttendance = async () => {
        try {
            const response = await axios.get('http://localhost:8080/attendance');
            setAttendanceList(response.data);
            setError(null);
        } catch (err) {
            console.error(err);
            setError('Unable to load attendance records. Make sure the backend is running and the API is available.');
        }
    };

    const handleChange = (e) => {
        setAttendance({ ...attendance, [e.target.name]: e.target.value });
    };

    const saveAttendance = async (e) => {
        e.preventDefault();

         const attendanceData = {
        employee: {
            empid: attendance.empId
        },
        attendance_date: attendance.attendanceDate,
        status: attendance.status
    };

        try {
            await axios.post('http://localhost:8080/attendance', attendanceData);
            alert("Attendance saved successfully!");
            setAttendance({
                empId: "",
                attendanceDate: "",
                status: "Present"
            });
            loadAttendance();
            setError(null);
        } catch (err) {
            console.error(err);
            setError('Unable to save attendance. Check the backend and try again.');
        }
    };

    const deleteAttendance = async (id) => {
        try {
            await axios.delete(`http://localhost:8080/attendance/${id}`);
            alert("Attendance deleted successfully!");
            loadAttendance();
            setError(null);
        } catch (err) {
            console.error(err);
            setError('Unable to delete attendance. Check the backend and try again.');
        }
    };

    return (
        <div className="container">
            <h2 className="mb-4">Attendance Management</h2>

            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}

            <div className="card p-3 mb-4">
                <form onSubmit={saveAttendance}>
                    <div className="row">

                        <div className="col-md-4 mb-3">
                            <label htmlFor="empId" className="form-label">Employee</label>
                            <select
                                className="form-control"
                                id="empId"
                                name="empId"
                                value={attendance.empId}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Employee</option>
                                {employees.map((employee) => (
                                    <option key={employee.empid} value={employee.empid}>
                                        {employee.empname}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-md-4 mb-3">
                            <label htmlFor="attendanceDate" className="form-label">Attendance Date</label>
                            <input
                                type="date"
                                className="form-control"
                                id="attendanceDate"
                                name="attendanceDate"
                                value={attendance.attendanceDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-4 mb-3">
                            <label htmlFor="status" className="form-label">Status</label>
                            <select
                                className="form-control"
                                id="status"
                                name="status"
                                value={attendance.status}
                                onChange={handleChange}
                            >
                                <option value="Present">Present</option>
                                <option value="Absent">Absent</option>
                                <option value="Leave">Leave</option>
                            </select>
                        </div>

                    </div>

                    <button type="submit" className="btn btn-primary">
                        Save Attendance
                    </button>
                </form>
            </div>

            <div className="card p-3">
                <h4 className="mb-3">Attendance Records</h4>
                <table className="table table-bordered table-striped">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Employee Name</th>
                            <th>Attendance Date</th>
                            <th>Status</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {attendanceList.map((record) => (
                            <tr key={record.attid}>
                                <td>{record.attid}</td>
                                <td>{record.employee?.empname}</td>
                                <td>{record.attendance_date}</td>
                                <td>{record.status}</td>
                                <td>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => deleteAttendance(record.attid)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Attendance;