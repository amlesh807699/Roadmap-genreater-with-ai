import React, { useState } from "react";
import axios from "axios";

const Otp = () => {
  const [form, setForm] = useState({
    email: "",
    otp: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/verify-otp", form);

      // If backend sends token after verification
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("userid", res.data.userId);
      }

      alert(res.data.message || "OTP Verified. Now login!");
    } catch (error) {
      console.error("OTP Verification failed:", error.response?.data || error.message);
      alert("OTP verification failed!");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        onChange={handleChange}
        value={form.email}
      />
      <input
        type="number"
        name="otp"
        placeholder="Enter OTP"
        onChange={handleChange}
        value={form.otp}
      />
      <button type="submit">Submit</button>
    </form>
  );
};

export default Otp;
