import { useState } from 'react';

const RegisterForm = () => {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.username || !form.email || !form.password) {
      setErrors({ form: 'All fields are required' });
      return;
    }
    alert('Registration submitted');
  };

  return (
    <form onSubmit={handleSubmit} className="w-50 mx-auto">
      {errors.form && <div className="alert alert-danger">{errors.form}</div>}
      <div className="mb-3">
        <label htmlFor="username" className="form-label">Username</label>
        <input
          id="username"
          name="username"
          type="text"
          className="form-control"
          placeholder="Enter username"
          value={form.username}
          onChange={handleChange}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="email" className="form-label">Email address</label>
        <input
          id="email"
          name="email"
          type="email"
          className="form-control"
          placeholder="Enter email"
          value={form.email}
          onChange={handleChange}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="password" className="form-label">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          className="form-control"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />
      </div>
      <button type="submit" className="btn btn-primary w-100">Register</button>
    </form>
  );
};

export default RegisterForm;
