import { useState, useEffect } from 'react';
import axios from 'axios';

function Leave() {
  const [form, setForm] = useState({
    EmpID: '',
    LeaveType: 'Sick',
    FromDate: '',
    ToDate: '',
    Reason: '',
    ApplyDate: '',
    Status: 'Pending',
  });

  const [employees, setEmployees] = useState([]);
  const [applications, setApplications] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const [empRes, leaveRes] = await Promise.all([
          axios.get('http://localhost:8080/employee'),
          axios.get('http://localhost:8080/leave'),
        ]);
        setEmployees(empRes.data);
        setApplications(leaveRes.data);
      } catch (err) {
        setError('Unable to load data.');
      }
    }

    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const response = await axios.post('http://localhost:8080/leave', {
        employee: { empID: Number(form.EmpID) },
        leaveType: form.LeaveType,
        fromDate: form.FromDate,
        toDate: form.ToDate,
        reason: form.Reason,
        applyDate: form.ApplyDate,
        status: form.Status,
      });

      setMessage('Leave application submitted successfully.');
      setForm({
        EmpID: '',
        LeaveType: 'Sick',
        FromDate: '',
        ToDate: '',
        Reason: '',
        ApplyDate: '',
        Status: 'Pending',
      });
      setApplications((prev) => [response.data, ...prev]);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          'Unable to submit Leave Application',
      );
    }
  };

  return (
    <div>
      <h2 className="mb-4">Leave Application</h2>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit} className="row g-3 mb-4">
        <div className="col-md-3">
          <label className="form-label">Employee</label>
          <select
            name="EmpID"
            value={form.EmpID}
            onChange={handleChange}
            className="form-select"
            required
          >
            <option value="">Select employee</option>
            {employees.map((emp) => (
              <option key={emp.empID} value={emp.empID}>
                {emp.empID} {emp.name ? `- ${emp.name}` : ''}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-3">
          <label className="form-label">Leave Type</label>
          <select
            name="LeaveType"
            value={form.LeaveType}
            onChange={handleChange}
            className="form-select"
          >
            <option value="Sick">Sick</option>
            <option value="Casual">Casual</option>
            <option value="Earned">Earned</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="col-md-3">
          <label className="form-label">From Date</label>
          <input
            type="date"
            name="FromDate"
            value={form.FromDate}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="col-md-3">
          <label className="form-label">To Date</label>
          <input
            type="date"
            name="ToDate"
            value={form.ToDate}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="col-12">
          <label className="form-label">Reason</label>
          <textarea
            name="Reason"
            value={form.Reason}
            onChange={handleChange}
            className="form-control"
            rows="3"
            required
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Apply Date</label>
          <input
            type="date"
            name="ApplyDate"
            value={form.ApplyDate}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Status</label>
          <select
            name="Status"
            value={form.Status}
            onChange={handleChange}
            className="form-select"
          >
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="col-md-4 d-flex align-items-end">
          <button type="submit" className="btn btn-primary w-100">
            Submit Leave
          </button>
        </div>
      </form>

      <h3>Leave Applications</h3>
      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead>
            <tr>
              <th>Leave ID</th>
              <th>Employee ID</th>
              <th>Type</th>
              <th>From</th>
              <th>To</th>
              <th>Apply Date</th>
              <th>Status</th>
              <th>Reason</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app.LeaveID}>
                <td>{app.leaveID}</td>
                <td>{app.employee?.empID ?? app.empID}</td>
                <td>{app.leaveType}</td>
                <td>{app.fromDate}</td>
                <td>{app.toDate}</td>
                <td>{app.applyDate}</td>
                <td>{app.status}</td>
                <td>{app.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Leave;