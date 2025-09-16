import React from 'react';

const Home = () => {
  return (
    <div className="my-5">
      <div className="text-center">
        <h1 className="mb-3">Employee Management System</h1>
        <p className="lead">
          Manage employee attendance, details, and stay productive.<br />
          <strong>Register or login to access your account</strong>.
        </p>
        <div className="mt-4">
          <a href="/register" className="btn btn-success me-3">
            <i className="bi bi-person-plus"></i> Register
          </a>
          <a href="/login" className="btn btn-primary">
            <i className="bi bi-box-arrow-in-right"></i> Login
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;
