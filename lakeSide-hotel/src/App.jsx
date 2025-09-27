import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

// MAIN LAYOUT + COMMONS
import Navbar from './components/layout/Navbar';
import AdminNavbar from './components/admin/AdminNavbar'; // Import your minimal admin navbar
import Footer from './components/layout/Footer';

// AUTH
import Login from './components/auth/Login';
import Registration from './components/auth/Registration';
import Profile from './components/auth/Profile';
import Logout from './components/auth/Logout';
import AuthProvider, { useAuth } from './components/auth/AuthProvider';
import RequireAuth from './components/auth/RequireAuth';

// ROOMS
import AddRoom from './components/room/AddRoom';
import ExistingRooms from './components/room/ExistingRooms';
import EditRoom from './components/room/EditRoom';
import RoomListing from './components/room/RoomListing';

// BOOKINGS
import CheckOut from './components/bookings/CheckOut';
import BookingSuccess from './components/bookings/BookingSucess';
import Bookings from './components/bookings/Bookings';
import FindBooking from './components/bookings/FindBooking';

// ADMIN PANEL FEATURES
import Admin from './components/admin/Admin';
import Users from './components/admin/Users';         
import Analytics from './components/admin/Analytics'; 

// HOME
import Home from './components/home/Home';

// ROUTER
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';

function AdminRoute({ children }) {
  const { isAdmin } = useAuth();
  return isAdmin ? children : <Navigate to="/login" />;
}

const AppContent = () => {
  const location = useLocation();
  const adminPaths = ['/admin', '/users', '/analytics'];
  const isAdminPath = adminPaths.includes(location.pathname);

  return (
    <>
      {isAdminPath ? <AdminNavbar /> : <Navbar />}
      <Routes>
        {/* Public and protected routes */}
        <Route path="/" element={<Home />} />
        <Route path="/edit-room/:id" element={<RequireAuth><EditRoom /></RequireAuth>} />
        <Route path="/existing-rooms" element={<RequireAuth><ExistingRooms /></RequireAuth>} />
        <Route path="/add-room" element={<RequireAuth><AddRoom /></RequireAuth>} />
        <Route path="/book-room/:id" element={<CheckOut />} />
        <Route path="/browse-all-rooms" element={<RoomListing />} />
        <Route path="/booking-sucess" element={<BookingSuccess />} />
        <Route path="/existing-bookings" element={<RequireAuth><Bookings /></RequireAuth>} />
        <Route path="/find-booking" element={<FindBooking />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/profile" element={<RequireAuth><Profile /></RequireAuth>} />
        <Route path="/logout" element={<Logout />} />

        {/* Admin area */}
        <Route path="/admin" element={<RequireAuth><AdminRoute><Admin /></AdminRoute></RequireAuth>} />
        <Route path="/users" element={<RequireAuth><AdminRoute><Users /></AdminRoute></RequireAuth>} />
        <Route path="/analytics" element={<RequireAuth><AdminRoute><Analytics /></AdminRoute></RequireAuth>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <Footer />
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
