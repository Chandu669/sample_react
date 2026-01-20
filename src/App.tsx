import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Registration from "./components/Registration";
import ForgetPassword from "./components/ForgetPassword";
import RecoverPassword from "./components/RecoverPassword";
const App = () => {
  const location = useLocation();

  const footerRoutes = ["/dashboard", "/services", "/menu",];

  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/forgot-password" element={<ForgetPassword />} />
        <Route path="/recover-password" element={<RecoverPassword />} />
        
      </Routes>

      {footerRoutes.includes(location.pathname) && <Footer />}
    </>
  );
};

const RootApp = () => (
  <Router>
    <App />
  </Router>
);

export default RootApp;
