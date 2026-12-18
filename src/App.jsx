import React, { useContext } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AdminContext } from "./context/AdminContext";
import { DoctorContext } from "./context/DoctorContext";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import Dashboard from "./pages/Admin/Dashboard";
import Appointment from "./pages/Admin/Appointment";
import AddDoctor from "./pages/Admin/AddDoctor";
import Doctorlist from "./pages/Admin/Doctorlist";
import DoctorDashboard from "./pages/Doctor/DoctorDashboard";
import DoctorAppointment from "./pages/Doctor/DoctorAppointment";
import DoctorProfile from "./pages/Doctor/DoctorProfile";

const App = () => {
  const { aToken } = useContext(AdminContext);
  const { dToken } = useContext(DoctorContext);

  return aToken || dToken ? (
    <div className="min-h-screen flex flex-col bg-surface text-ink">
      <ToastContainer position="top-right" autoClose={3000} theme="light" />
      <Navbar />
      <div className="flex flex-1 items-stretch">
        <Sidebar />
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          <Routes>
            {/* Redirect root */}
            <Route
              path="/"
              element={
                aToken ? (
                  <Navigate to="/admin-dashboard" />
                ) : dToken ? (
                  <Navigate to="/doctor-dashboard" />
                ) : (
                  <Login />
                )
              }
            />

            {/* Admin Route */}
            <Route path="/admin-dashboard" element={<Dashboard />} />
            <Route path="/all-appointments" element={<Appointment />} />
            <Route path="/add-doctor" element={<AddDoctor />} />
            <Route path="/doctor-list" element={<Doctorlist />} />

            {/* Doctor Route */}
            <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
            <Route path="/doctor-appointments" element={<DoctorAppointment />} />
            <Route path="/doctor-profile" element={<DoctorProfile />} />
          </Routes>
        </main>
      </div>
    </div>
  ) : (
    <div className="min-h-screen bg-surface text-ink">
      <Login />
      <ToastContainer position="top-right" autoClose={3000} theme="light" />
    </div>
  );
};

export default App;
