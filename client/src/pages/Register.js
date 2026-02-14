import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = "https://eventmanagement-cnil.onrender.com/api";

function Register() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
  try {
    await axios.post(`${API}/auth/register`, form);
    navigate("/login");
  } catch (err) {
    console.log(err.response?.data);
    alert(err.response?.data?.message || "Registration failed");
  }
};

  return (
    <form onSubmit={handleSubmit} className="col-md-6 mx-auto">
      <h2>Register</h2>
      <input className="form-control mb-3" placeholder="Name"
        onChange={e => setForm({...form, name: e.target.value})} />
      <input className="form-control mb-3" placeholder="Email"
        onChange={e => setForm({...form, email: e.target.value})} />
      <input type="password" className="form-control mb-3" placeholder="Password"
        onChange={e => setForm({...form, password: e.target.value})} />
      <button className="btn btn-success w-100">Register</button>
    </form>
  );
}

export default Register;
