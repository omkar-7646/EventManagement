import { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const API = "https://eventmanagement-cnil.onrender.com/api";

function Login() {
  const [form, setForm] = useState({});
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
     e.preventDefault();
  try {
    const res = await axios.post(`${API}/auth/login`, form);
    login(res.data);
    navigate("/");
  } catch (err) {
    console.log(err.response?.data);
    alert(err.response?.data?.message || "Login failed");
  }
};

  return (
    <form onSubmit={handleSubmit} className="col-md-6 mx-auto">
      <h2>Login</h2>
      <input className="form-control mb-3" placeholder="Email"
        onChange={e => setForm({...form, email: e.target.value})} />
      <input type="password" className="form-control mb-3" placeholder="Password"
        onChange={e => setForm({...form, password: e.target.value})} />
      <button className="btn btn-primary w-100">Login</button>
    </form>
  );
}

export default Login;
