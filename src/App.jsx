import React from "react";
import { Route, Routes } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import AdminDashboard from "./pages/admin/Dashboard";
import Rooms from "./pages/admin/clinicRooms";
import AdminAppointment from "./pages/admin/appointments";
import Doctors from "./pages/admin/doctors";
import { Bounce, ToastContainer } from "react-toastify";

const App = () => {
  return (
    <>
      <Routes>
        <Route index element={<LandingPage />} />
        <Route path="/admin_dashboard" element={<AdminDashboard />} />
        <Route path="/admin_rooms" element={<Rooms />} />
        <Route path="/admin_appointments" element={<AdminAppointment />} />
        <Route path="/admin_doctors" element={<Doctors />} />
      </Routes>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </>
  );
};

export default App;
