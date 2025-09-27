import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

const cardStyle = {
  boxShadow: '0 6px 32px 0 rgba(31,41,55,0.11)',
  borderRadius: '16px',
  background: 'linear-gradient(135deg, #fdf6fa 0%, #ecfcff 100%)',
  transition: 'transform 0.2s, box-shadow 0.2s',
  cursor: 'pointer'
};

const AdminNavbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const goToProfile = () => {
    navigate('/profile');
  };

  return (
    <nav className="navbar navbar-light bg-light justify-content-end px-3">
      <button onClick={goToProfile} className="btn btn-primary me-2">Profile</button>
      <button onClick={logout} className="btn btn-danger">Logout</button>
    </nav>
  );
};

const Admin = () => {
  return (
    <>
      <AdminNavbar />
      <section className="container my-5">
        <div className="text-center mb-5">
          <h1 className="fw-bold display-5" style={{ color: '#256db7' }}>
            <i className="bi bi-shield-lock"></i> Welcome, Admin!
          </h1>
          <p className="lead text-secondary">All hotel operations in one control panel.</p>
        </div>

        <div className="row justify-content-center gap-4">
          <div className="col-md-4 mb-4">
            <div style={cardStyle} className="p-4 h-100">
              <h4 className="mb-3" style={{ color: '#2a2e83' }}>
                <i className="bi bi-door-closed"></i> Manage Rooms
              </h4>
              <p className="text-muted">Add, update, or delete rooms. Adjust pricing and amenities instantly.</p>
              <Link to="/existing-rooms" className="btn btn-gradient w-100">
                Go to Rooms <i className="bi bi-arrow-right-circle ms-2"></i>
              </Link>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div style={cardStyle} className="p-4 h-100">
              <h4 className="mb-3" style={{ color: '#2a2e83' }}>
                <i className="bi bi-journal-check"></i> Manage Bookings
              </h4>
              <p className="text-muted">Review, modify, or cancel bookings in real time.</p>
              <Link to="/existing-bookings" className="btn btn-gradient w-100">
                Go to Bookings <i className="bi bi-arrow-right-circle ms-2"></i>
              </Link>
            </div>
          </div>
        </div>

        <div className="row justify-content-center gap-4">
          <div className="col-md-4 mb-4">
            <div style={cardStyle} className="p-4 h-100">
              <h4 className="mb-3" style={{ color: '#2a2e83' }}>
                <i className="bi bi-people"></i> Manage Users
              </h4>
              <p className="text-muted">View, modify user accounts and roles.</p>
              <Link to="/users" className="btn btn-gradient w-100">
                Go to Users <i className="bi bi-arrow-right-circle ms-2"></i>
              </Link>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div style={cardStyle} className="p-4 h-100">
              <h4 className="mb-3" style={{ color: '#2a2e83' }}>
                <i className="bi bi-bar-chart-line"></i> Reports & Analytics
              </h4>
              <p className="text-muted">View booking statistics and occupancy charts.</p>
              <Link to="/analytics" className="btn btn-gradient w-100">
                View Reports <i className="bi bi-arrow-right-circle ms-2"></i>
              </Link>
            </div>
          </div>
        </div>

        <style>{`
          .btn-gradient {
            background: linear-gradient(90deg, #818cf8 0%, #0eaef9 100%);
            color: white;
            font-weight: 600;
            border-radius: 8px;
            transition: 0.3s;
          }
          .btn-gradient:hover {
            background: linear-gradient(90deg, #0eaef9 0%, #818cf8 100%);
            box-shadow: 0 4px 16px rgba(14, 174, 249, 0.8);
          }
        `}</style>
      </section>
    </>
  );
};

export default Admin;
