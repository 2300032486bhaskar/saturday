import React from 'react';
import { useNavigate } from 'react-router-dom';

const AdminNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token'); // clear token on logout
    navigate('/login'); // redirect to login page
  };

  const handleProfile = () => {
    navigate('/profile'); // redirect to profile page
  };

  return (
    <nav className="navbar navbar-light bg-light justify-content-end px-3">
      <button className="btn btn-outline-primary me-2" onClick={handleProfile}>
        Profile
      </button>
      <button className="btn btn-outline-danger" onClick={handleLogout}>
        Logout
      </button>
    </nav>
  );
};

export default AdminNavbar;
