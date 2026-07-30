import {useState, useEffect} from "react";
import axios from "axios";

function Payment(){

    const[employees, setEmployees] = useState([]);
    const[payments, setPayments] = useState([]);

    const[payment, setPayment] = useState({
        empid:"",
        paymentmonth:"",
        paymentyear:"",
        paymentdate:"",
        paymentmode:"",
        amount:"",
        remarks:""
    });

    useEffect(() => {
        loadEmployees();
        loadPayments();
    }, []);

    const loadEmployees = async () => {
        const result = await axios.get(
            "http://localhost:8080/employee"
        );
        setEmployees(result.data);
    };

    const loadPayments = async () => {
        const result = await axios.get(
            "http://localhost:8080/payment"
        );
        setPayments(result.data);
    };

    const handleEmployeeChange = async (e) => {

        const empid = e.target.value;

        try{

            const result = await axios.get(
                `http://localhost:8080/salary/employee/${empid}`
            );

            setPayment(prev => ({
                ...prev,
                empid: empid,
                amount: result.data.netsalary
            }));

        } catch (error) {
            console.log(error);
            setPayment(prev => ({
                ...prev,
                empid: empid,
                amount: ""
            }));
        }
    };

    const savePayment = async (e) => {
        
        e.preventDefault();

        try{

            const paymentData = {
                paymentmonth: payment.paymentmonth,
                paymentyear: payment.paymentyear,
                paymentdate: payment.paymentdate,
                paymentmode: payment.paymentmode,
                amount: payment.amount,
                remarks: payment.remarks,

                employee: {
                    empid: payment.empid
                }
            };

            await axios.post(

                "http://localhost:8080/payment",
                paymentData
            );

            alert("Payment save Successfully!");

            setPayment({

                empid: "",
                paymentmonth: "",
                paymentyear: "",
                paymentdate: "",
                paymentmode: "",
                amount: "",
                remarks: ""
            });

            loadPayments();
        } catch (error) {
            alert(
                error.response?.data ||
                "Payment already exists fot this employee and month"
            );
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setPayment(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const deletePayment = async (id) => {

        if(window.confirm("Delete Payment ?")){

            await axios.delete(
                `http://localhost:8080/payment/${id}`
            );

            loadPayments();
        }
    };

    return (
        <div className="container mt-4">

            <h2 className="mb-4">
                Payment Management
            </h2>

            <div className="card p-3 mb-4">

                <form onSubmit={savePayment}>

                    <div className="row">

                        <div className="col-md-4 mb-3">
                            <label>Employee</label>

                            <select 
                                name="empid"
                                className="form-control"
                                value={payment.empid}
                                onChange={handleEmployeeChange}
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

                        <div className="col-md-4 mb-3">
                            <label>Payment Month</label>

                            <select
                                name="paymentmonth"
                                className="form-control"
                                value={payment.paymentmonth}
                                onChange={handleChange}
                                required
                                >
                                    <option value="">
                                        Select Month
                                    </option>

                                    <option>January</option>
                                    <option>February</option>
                                    <option>March</option>
                                    <option>April</option>
                                    <option>May</option>
                                    <option>June</option>
                                    <option>July</option>
                                    <option>August</option>
                                    <option>September</option>
                                    <option>October</option>
                                    <option>November</option>
                                    <option>December</option>
                                </select>
                        </div>

                        <div className="col-md-4 mb-3">
                            <label>Payment Year</label>

                            <select 
                                name="paymentyear"
                                className="form-control"
                                value={payment.paymentyear}
                                onChange={handleChange}
                                required>

                                    <option value="">
                                        Select Year
                                    </option>

                                    {Array.from(
                                        { length: 10 },
                                        (_, i) => new Date().getFullYear() + i
                                    ).map((year) => (
                                        <option
                                            key={year}
                                            value={year}
                                        >
                                            {year}
                                        </option>
                                    ))}
                                </select>
                        </div>

                        <div className="col-md-4 mb-3">
                            <label>Payment Date</label>

                            <input 
                                type="date"
                                name="paymentdate"
                                className="form-control"
                                value={payment.paymentdate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-4 mb-3">
                            <label>Payment Mode</label>

                            <select
                                name="paymentmode"
                                className="form-control"
                                value={payment.paymentmode}
                                onChange={handleChange}
                                required
                            >

                                <option value="">
                                    Select Mode
                                </option>

                                <option>Cash</option>
                                <option>UPI</option>
                                <option>Bank Transfer</option>
                                <option>Cheque</option>
                            </select>
                        </div>

                        <div className="col-md-4 mb-3">
                            <label>Amount</label>

                            <input
                                type="number"
                                name="amount"
                                className="form-control"
                                value={payment.amount}
                                readOnly
                            />
                        </div>

                        <div className="col-md-12 mb-3">
                            <label>Remarks</label>

                            <textarea
                                name="remarks"
                                className="form-control"
                                value={payment.remarks}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary">
                            Save Payment
                        </button>
                </form>
            </div>

            <div className="card p-3">

                <h4>Payment List</h4>

                <table className="table table-bordered table-striped">

                    <thead>
                        <tr>
                            <th>ID</th>
                             <th>Employee</th>
                            <th>Month</th>
                            <th>Year</th>
                            <th>Date</th>
                            <th>Mode</th>
                            <th>Amount</th>
                            <th>Remarks</th>
                            <th>Delete</th>
                        </tr>
                    </thead>

                    <tbody>

                        {payments.map((p) => (
                            <tr key={p.paymentid}>

                            <td>{p.paymentid}</td>
                            <td>{p.employee?.empname}</td>
                            <td>{p.paymentmonth}</td>
                            <td>{p.paymentyear}</td>
                            <td>{p.paymentdate}</td>
                            <td>{p.paymentmode}</td>
                            <td>{p.amount}</td>
                            <td>{p.remakrs}</td>

                            <td>
                                <button
                                    className="btn btn-danger"
                                    onClick={ () =>
                                        deletePayment(
                                            p.paymentid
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
    );
}

export default Payment;