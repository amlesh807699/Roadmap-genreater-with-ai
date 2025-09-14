// Register.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [form, setForm] = useState({
    names: "",
    email: "",
    password: "",
  });

const navigate=useNavigate()

  // Form change handler
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault(); // ✅ Correct spelling
    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", form);
      
      // Save token & userId in localStorage
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userid", res.data.userId);
     navigate("/otp")
      alert("Registration successful!");
    } catch (error) {
      console.error("Error during registration:", error);
      alert("Registration failed! cheack your mail to verifey otp");
      
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" name="names" placeholder="Name" onChange={handleChange} value={form.name} />
      <input type="email" name="email" placeholder="Email" onChange={handleChange} value={form.email} />
      <input type="password" name="password" placeholder="Password" onChange={handleChange} value={form.password} />
      <button type="submit">Submit</button>
    </form>
  );
};

export default Register;
