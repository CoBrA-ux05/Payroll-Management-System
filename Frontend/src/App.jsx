import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Sidebar from "./components/Sidebar";
import Department from "./components/Department";
import Employee from "./components/Employee";
import Attendance from "./components/Attendance";
import Salary from "./components/Salary";
import Payment from "./components/Payment";
import Dashboard from "./components/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Logout from "./components/Logout";
// import Leave from "./components/Leave";

function Layout(){

  return (

    <div className="d-flex">

      <Sidebar />

      <div className="container-fluid p-4">

        <Routes>

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
            />

            <Route
            path="/department"
            element={
              <ProtectedRoute>
                <Department />
              </ProtectedRoute>
            }
            />

            <Route
            path="/employee"
            element={
              <ProtectedRoute>
                <Employee />
              </ProtectedRoute>
            }
            />

            <Route
            path="/attendance"
            element={
              <ProtectedRoute>
                <Attendance />
              </ProtectedRoute>
            }
            />

            <Route
            path="/salary"
            element={
              <ProtectedRoute>
                <Salary />
              </ProtectedRoute>
            }
            />

            <Route
            path="/payment"
            element={
              <ProtectedRoute>
                <Payment />
              </ProtectedRoute>
            }
            />

            <Route
            path="/logout"
            element={
              <ProtectedRoute>
                <Logout />
              </ProtectedRoute>
            }
            />

        </Routes>
      </div>
    </div>
  );
}

function App(){

  return (

    <BrowserRouter>

    <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route path="/*" element={<Layout />} />

    </Routes>
    </BrowserRouter>
  );
}

export default App;
