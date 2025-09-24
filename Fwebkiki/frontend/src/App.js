import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import UserForm from "./components/UserForm";
import UserLogin from "./components/UserLogin";

function App() {
  return (
    <Router>
      <nav>
        <ul>
          <li><Link to="/register">สมัครสมาชิก</Link></li>
          <li><Link to="/login">เข้าสู่ระบบ</Link></li>
        </ul>
      </nav>

      <Routes>
        <Route path="/register" element={<UserForm />} />
        <Route path="/login" element={<UserLogin />} />
      </Routes>
    </Router>
  );
}

export default App;
