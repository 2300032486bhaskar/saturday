import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { registerUser } from '../utils/ApiFunctions';

const Registration = () => {
  const [registration, setRegistration] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    mobile: ''   // Added mobile field
  });
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleInputChange = (e) => {
    setRegistration({ ...registration, [e.target.name]: e.target.value });
  };

  const handleRegistration = async (e) => {
    e.preventDefault();
    try {
      const success = await registerUser(registration);
      if (success) {
        setSuccessMessage(success);
        setRegistration({
          firstName: '',
          lastName: '',
          email: '',
          password: '',
          mobile: ''    // Reset mobile field
        });
      } else {
        setErrorMessage('Registration failed');
      }
    } catch (error) {
      setErrorMessage(`Registration failed: ${error.message}`);
    }

    setTimeout(() => {
      setErrorMessage('');
      setSuccessMessage('');
    }, 4000);
  };

  return (
    <section className="container col-6 mt-5 mb-5">
      {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
      {successMessage && <div className="alert alert-success">{successMessage}</div>}

      <h2>Registration</h2>
      <form onSubmit={handleRegistration}>
        <div className="mb-3 row">
          <label htmlFor="firstName" className="col-sm-2 col-form-label">First Name</label>
          <div>
            <input
              id="firstName"
              type="text"
              className="form-control"
              name="firstName"
              value={registration.firstName}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>

        <div className="mb-3 row">
          <label htmlFor="lastName" className="col-sm-2 col-form-label">Last Name</label>
          <div>
            <input
              id="lastName"
              type="text"
              className="form-control"
              name="lastName"
              value={registration.lastName}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>

        <div className="mb-3 row">
          <label htmlFor="email" className="col-sm-2 col-form-label">Email</label>
          <div>
            <input
              id="email"
              type="email"
              className="form-control"
              name="email"
              value={registration.email}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>

        <div className="mb-3 row">
          <label htmlFor="mobile" className="col-sm-2 col-form-label">Mobile</label>
          <div>
            <input
              id="mobile"
              type="tel"
              className="form-control"
              name="mobile"
              value={registration.mobile}
              onChange={handleInputChange}
              required
              pattern="[0-9]{10}"
              title="Please enter a 10-digit mobile number"
            />
          </div>
        </div>

        <div className="mb-3 row">
          <label htmlFor="password" className="col-sm-2 col-form-label">Password</label>
          <div>
            <input
              id="password"
              type="password"
              className="form-control"
              name="password"
              value={registration.password}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>

        <div className="mb-3">
          <button className="btn btn-primary" style={{ marginRight: "10px" }}>Register</button>
          <span style={{ marginLeft: "10px" }}>
            Already have an account? <Link to="/login">Login</Link>
          </span>
        </div>
      </form>
    </section>
  );
};

export default Registration;
