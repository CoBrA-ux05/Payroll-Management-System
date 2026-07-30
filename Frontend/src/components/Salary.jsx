import { useState, useEffect } from "react";
import axios from "axios";

function Salary() {

    const [salaryid, setSalaryId] = useState(null);
    const [employees, setEmployees] = useState([]);
    const [salaryList, setSalaryList] = useState([]);

    const [salary, setSalary] = useState({
        empId: "",
        basicsalary: "",
        hra: "",
        da: "",
        ta: "",
        pf: "",
        netsalary: ""
    });

    useEffect(() => {
        loadEmployees();
        loadSalary();
    }, []);

    const loadEmployees = async () => {
        try {
            const response = await axios.get("http://localhost:8080/employee");
            setEmployees(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const loadSalary = async () => {
        try {
            const response = await axios.get("http://localhost:8080/salary");
            setSalaryList(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleChange = async (e) => {
        const { name, value } = e.target;

        if (name === "empId") {
            try {
                const response = await axios.get(
                    `http://localhost:8080/employee/${value}`
                );

                const emp = response.data;

                const basicsalary = Number(emp.basicsalary);

                const hra = basicsalary * 0.20;
                const da = basicsalary * 0.10;
                const ta = basicsalary * 0.05;
                const pf = basicsalary * 0.12;

                const netsalary =
                    basicsalary + hra + da + ta - pf;

                setSalary({
                    empId: value,
                    basicsalary,
                    hra,
                    da,
                    ta,
                    pf,
                    netsalary
                });

            } catch (error) {
                console.error(error);
            }

        } else {

            setSalary({
                ...salary,
                [name]: value
            });
        }
    };

    const saveSalary = async (e) => {

        e.preventDefault();

        const salaryData = {
            employee: {
                empid: salary.empId
            },
            basicsalary: salary.basicsalary,
            hra: salary.hra,
            da: salary.da,
            ta: salary.ta,
            pf: salary.pf,
            netsalary: salary.netsalary
        };

        try {

            if (salaryid == null) {

                await axios.post(
                    "http://localhost:8080/salary",
                    salaryData
                );

                alert("Salary Generated Successfully!");

            } else {

                await axios.put(
                    `http://localhost:8080/salary/${salaryid}`,
                    salaryData
                );

                alert("Salary Updated Successfully!");
            }

            clearForm();
            loadSalary();

        } catch (error) {
            console.error(error);
        }
    };

    const editSalary = (sal) => {

        setSalaryId(sal.salaryid);

        setSalary({
            empId: sal.employee?.empid || "",
            basicsalary: sal.basicsalary || "",
            hra: sal.hra || "",
            da: sal.da || "",
            ta: sal.ta || "",
            pf: sal.pf || "",
            netsalary: sal.netsalary || ""
        });
    };

    const deleteSalary = async (id) => {

        if (
            !window.confirm(
                "Are you sure you want to delete this salary record?"
            )
        ) {
            return;
        }

        try {

            await axios.delete(
                `http://localhost:8080/salary/${id}`
            );

            alert("Salary Deleted");

            loadSalary();

        } catch (error) {
            console.error(error);
        }
    };

    const clearForm = () => {

        setSalary({
            empId: "",
            basicsalary: "",
            hra: "",
            da: "",
            ta: "",
            pf: "",
            netsalary: ""
        });

        setSalaryId(null);
    };

    return (

        <div className="container mt-4">

            <div className="card shadow mb-4">

                <div className="card-header bg-primary text-white">
                    <h2 className="m-0">
                        Salary Management
                    </h2>
                </div>

                <div className="card-body">

                    <form onSubmit={saveSalary}>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Employee
                                </label>

                                <select
                                    name="empId"
                                    className="form-select"
                                    value={salary.empId}
                                    onChange={handleChange}
                                    required
                                >

                                    <option value="">
                                        Select Employee
                                    </option>

                                    {employees.map((emp) => (

                                        <option
                                            key={emp.empid}
                                            value={emp.empid}
                                        >

                                            {emp.empname}

                                        </option>
                                    ))}

                                </select>

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Basic Salary</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    value={salary.basicsalary}
                                    readOnly
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>HRA</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    value={salary.hra}
                                    readOnly
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>DA</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    value={salary.da}
                                    readOnly
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>TA</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    value={salary.ta}
                                    readOnly
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>PF</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    value={salary.pf}
                                    readOnly
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Net Salary</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    value={salary.netsalary}
                                    readOnly
                                />

                            </div>

                        </div>

                        <button
                            type="submit"
                            className="btn btn-success me-2"
                        >

                            {salaryid == null
                                ? "Generate Salary"
                                : "Update Salary"}

                        </button>

                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={clearForm}
                        >

                            Clear

                        </button>

                    </form>

                </div>

            </div>

            <div className="card shadow">

                <div className="card-header bg-dark text-white">

                    <h4 className="m-0">
                        Salary List
                    </h4>

                </div>

                <div className="card-body">

                    <table className="table table-bordered table-striped">

                        <thead>

                            <tr>

                                <th>ID</th>
                                <th>Employee</th>
                                <th>Basic</th>
                                <th>HRA</th>
                                <th>DA</th>
                                <th>TA</th>
                                <th>PF</th>
                                <th>Net Salary</th>
                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {salaryList.map((sal) => (

                                <tr key={sal.salaryId}>

                                    <td>{sal.salaryId}</td>

                                    <td>
                                        {sal.employee?.empname}
                                    </td>

                                    <td>{sal.basicsalary}</td>

                                    <td>{sal.hra}</td>

                                    <td>{sal.da}</td>

                                    <td>{sal.ta}</td>

                                    <td>{sal.pf}</td>

                                    <td>{sal.netsalary}</td>

                                    <td>

                                        <button
                                            className="btn btn-warning btn-sm me-2"
                                            onClick={() => editSalary(sal)}
                                        >

                                            Edit

                                        </button>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() =>
                                                deleteSalary(
                                                    sal.salaryId
                                                )
                                            }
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

        </div>
    );
}

export default Salary;