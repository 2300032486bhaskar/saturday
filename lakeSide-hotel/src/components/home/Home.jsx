import React from 'react';
import MainHeader from '../layout/MainHeader';
import HotelService from '../common/HotelService';
import Parallax from '../common/Parallax';
import RoomCarousel from '../common/RoomCarousel';
import RoomSearch from '../common/RoomSearch';
import { useLocation } from 'react-router-dom';

const Home = () => {
  const location = useLocation();
  const message = location.state && location.state.message;
  const currentUser = localStorage.getItem('currentUser');

  return (
    <>
      {message && (
        <p className="bg-yellow-100 text-yellow-800 p-3 rounded-md max-w-xl mx-auto my-4 text-center animate-pulse">
          {message}
        </p>
      )}
      {currentUser && (
        <h6 className="bg-green-100 text-green-800 p-3 rounded-md max-w-xl mx-auto my-2 text-center font-semibold animate-fade-in">
          You are logged in as <span className="text-green-600">{currentUser}</span>
        </h6>
      )}

      <section className="min-h-screen bg-gradient-to-r from-blue-50 to-indigo-50 transition-colors duration-700">
        <MainHeader />
        <div className="container mx-auto p-6 space-y-12">
          <RoomSearch />
          <RoomCarousel />
          <Parallax />
          <HotelService />
          <Parallax />
          <RoomCarousel />
        </div>
      </section>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        .animate-fade-in {
          animation: fade-in 2s ease forwards;
        }
      `}</style>
    </>
  );
};

export default Home;
