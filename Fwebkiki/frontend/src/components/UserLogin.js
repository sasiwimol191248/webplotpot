import React, { useState } from "react";

export default function UserLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        alert("ยินดีต้อนรับเข้าสู่ เว็บplotpot-comics 🎉");
        localStorage.setItem("token", data.token);
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert("❌ เกิดข้อผิดพลาด");
    }
  };

  return (
    <div>
      <h2>เข้าสู่ระบบ</h2>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
