import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import api from "../api/client";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/profile";

  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    try {
      const { data } = await api.post(
        "/api/auth/login/",
        { username: form.username, password: form.password },
        { headers: { "Content-Type": "application/json" } }
      );

      // Expecting { access, refresh, ... }
      if (!data?.access) throw new Error("No access token in response.");
      localStorage.setItem("access", data.access);
      if (data.refresh) localStorage.setItem("refresh", data.refresh);

      navigate(from, { replace: true });
    } catch (err) {
      const serverMsg =
        err?.response?.data &&
        (typeof err.response.data === "string"
          ? err.response.data
          : JSON.stringify(err.response.data));
      setMsg(serverMsg || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container py-4">
      <h1 className="mb-3">Login</h1>
      <form className="row g-3" onSubmit={handleSubmit}>
        <div className="col-md-6">
          <label className="form-label">Username</label>
          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">Password</label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="col-12">
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
          <Link to="/register" className="btn btn-link ms-2">Create account</Link>
        </div>
      </form>
      {msg && <div className="alert alert-danger mt-3">{msg}</div>}
    </div>
  );
}
