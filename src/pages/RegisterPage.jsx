import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../index.css"; // import shared styles

function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    contact_number: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userExists = users.find((u) => u.username === form.username);

    if (userExists) {
      alert("Username already exists");
      return;
    }

    const newUser = {
      name: form.name,
      age: form.age,
      gender: form.gender,
      contact_number: form.contact_number,
      email: form.email,
      username: form.username,
      password: form.password,
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");
    navigate("/login");
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleSubmit} className="auth-form">
        <h2>Register</h2>
        <input name="name" placeholder="Name" onChange={handleChange} required className="auth-input" />
        <input name="age" type="number" placeholder="Age" onChange={handleChange} required className="auth-input" />
        <select name="gender" onChange={handleChange} required className="auth-input">
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <input name="contact_number" placeholder="Contact Number" onChange={handleChange} required className="auth-input" />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required className="auth-input" />
        <input name="username" placeholder="Username" onChange={handleChange} required className="auth-input" />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} required className="auth-input" />
        <input name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} required className="auth-input" />
        <button type="submit" className="auth-button">Register</button>
        <p className="auth-footer">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>Login</span>
        </p>
      </form>
    </div>
  );
}

export default RegisterPage;
