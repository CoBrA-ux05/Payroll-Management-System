import { useEffect, useState} from "react";
import axios from "axios";

function Dashboard(){

    const [departmentCount, setDepartmentCount] = useState(0);
    const [employeeCount, setEmployeeCount] = useState(0);
    const [salaryCount, setSalaryCount] = useState(0);
    const [paymentCount, setPaymentCount] = useState(0);

    useEffect(() => {
        loadDashboard();
    },[]);

    const loadDashboard = async () => {

        try{

            const deptRes = await axios.get(
                "http://localhost:8080/department"
            );

            const empRes = await axios.get(
                "http://localhost:8080/employee"
            );

            const salRes = await axios.get(
                "http://localhost:8080/salary"
            );

            const payRes = await axios.get(
                "http://localhost:8080/payment"
            );

            setDepartmentCount(
                deptRes.data.length
            );

             setEmployeeCount(
                empRes.data.length
            );

             setSalaryCount(
                salRes.data.length
            );

             setPaymentCount(
                payRes.data.length
            );
        }catch (error) {
            console.log(error);
        }
    };

    return (
        
        <div className="container-fluid">

            <h2 className="mb-4">
                Payroll Dashboard
            </h2>

            <div className="row">

                <div className="col-md-3">
                    <div className="card text-center shadow">
                        <div className="card-body">
                            <h5>Total Departments</h5>
                            <h2>{departmentCount}</h2>
                        </div>
                    </div>
                </div>

                 <div className="col-md-3">
                    <div className="card text-center shadow">
                        <div className="card-body">
                            <h5>Total Employees</h5>
                            <h2>{employeeCount}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card text-center shadow">
                        <div className="card-body">
                            <h5>Total Salaries</h5>
                            <h2>{salaryCount}</h2>
                        </div>
                    </div>
                </div>

                  <div className="col-md-3">
                    <div className="card text-center shadow">
                        <div className="card-body">
                            <h5>Total Payments</h5>
                            <h2>{paymentCount}</h2>
                        </div>
                    </div>
                </div>

            </div>

            <div className="mt-5">

                <div className="card-shadow">

                    <div className="card-body">

                        <h4>
                            Welcome to Payroll Management System
                        </h4>

                        <p>
                            Manage Departments,Employees,Attendance, Salary
                            and Payment information from one place.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );

}

export default Dashboard;