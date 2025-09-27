import axios from 'axios';
import FormData from 'form-data';

export const api = axios.create({
  baseURL: 'http://localhost:9192/',
});

export const getHeader = () => {
  const token = localStorage.getItem('token'); // Ensure this key matches your login storage
  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
};

// Get all users with auth header
export async function getAllUsers() {
  try {
    const response = await api.get('/users/all-users', {
      headers: getHeader(),
    });
    return response.data;
  } catch (error) {
    throw new Error(`Failed to fetch users: ${error.message}`);
  }
}

// Add a new room
export async function addRoom(photo, roomType, roomPrice) {
  try {
    const formData = new FormData();
    formData.append('photo', photo);
    formData.append('roomType', roomType);
    formData.append('roomPrice', roomPrice);

    const response = await api.post('/rooms/new', formData, {
      headers: { ...getHeader(), 'Content-Type': 'multipart/form-data' },
    });
    if (response.status === 200) {
      return true;
    } else {
      throw new Error(`Failed to add room. Server returned status: ${response.status}`);
    }
  } catch (error) {
    throw new Error(`Error adding room: ${error.message}`);
  }
}

// Get room type list
export async function getRoomType() {
  try {
    const response = await api.get('/rooms/roomType');
    return response.data;
  } catch (error) {
    throw new Error('Error in getting room type');
  }
}

// Get all rooms
export default async function getAllRooms() {
  try {
    const result = await api.get('/rooms/all-rooms');
    return result.data;
  } catch (error) {
    throw new Error('Error in getting all rooms');
  }
}

// Delete room
export async function deleteRoom(id) {
  try {
    const response = await api.delete(`/rooms/delete/room/${id}`, {
      headers: getHeader(),
    });
    return response;
  } catch (error) {
    throw new Error(`Error deleting room: ${error.message}`);
  }
}

// Update room
export async function updateRoom(id, photo, roomType, roomPrice) {
  try {
    const formData = new FormData();
    formData.append('photo', photo);
    formData.append('roomType', roomType);
    formData.append('roomPrice', roomPrice);

    const response = await api.put(`/rooms/update/${id}`, formData, {
      headers: { ...getHeader(), 'Content-Type': 'multipart/form-data' },
    });
    return response;
  } catch (error) {
    throw new Error(`Error updating room: ${error.message}`);
  }
}

// Get room by ID
export async function getRoomById(id) {
  try {
    const response = await api.get(`/rooms/room/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(`Error getting room: ${error.message}`);
  }
}

// Book room
export async function bookRoom(id, booking) {
  try {
    const response = await api.post(`bookings/room/${id}/booking`, booking, {
      headers: getHeader(),
    });
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw new Error(error.response.data);
    } else {
      throw new Error(`Error Booking Room: ${error.message}`);
    }
  }
}

// Get all bookings
export async function getAllBookings() {
  try {
    const response = await api.get('/bookings/all-bookings');
    return response.data;
  } catch (error) {
    throw new Error(`Error in getting all bookings: ${error.message}`);
  }
}

// Get booking by confirmation code
export async function getBookingByConfirmationCode(confirmationCode) {
  try {
    const response = await api.get(`/bookings/confirmation/${confirmationCode}`);
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw new Error(error.response.data);
    } else {
      throw new Error(`Error in getting booking: ${error.message}`);
    }
  }
}

// Cancel booking by ID
export async function cancelBooking(bookingId) {
  try {
    const response = await api.delete(`/bookings/booking/${bookingId}/delete`, {
      headers: getHeader(),
    });
    return response.data;
  } catch (error) {
    throw new Error(`Error in cancelling booking: ${error.message}`);
  }
}

// Get available rooms with filters
export async function getAvailableRooms(checkInDate, checkOutDate, roomType) {
  try {
    const response = await api.get(
      `/rooms/available-rooms?checkInDate=${checkInDate}&checkOutDate=${checkOutDate}&roomType=${roomType}`
    );
    return response;
  } catch (error) {
    throw new Error(`Error fetching available rooms: ${error.message}`);
  }
}

// Register user
export async function registerUser(registration) {
  try {
    const response = await api.post('/auth/register-user', registration);
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw new Error(error.response.data);
    } else {
      throw new Error(`User registration error: ${error.message}`);
    }
  }
}

// Login user
export async function loginUser(login) {
  try {
    const response = await api.post('/auth/login', login);
    if (response.status >= 200 && response.status <= 299) {
      localStorage.setItem('token', response.data.jwtToken); // Store JWT token on login success
      return response.data;
    } else {
      return null;
    }
  } catch (error) {
    console.log('Error in login function:', error);
    return null;
  }
}

// Get user profile
export async function getUserProfile(userId) {
  try {
    const response = await api.get(`/users/profile/${userId}`, {
      headers: getHeader(),
    });
    return response.data;
  } catch (error) {
    throw error;
  }
}

// Delete a user by ID
export async function deleteUser(userId) {
  try {
    const response = await api.delete(`/users/delete/${userId}`, {
      headers: getHeader(),
    });
    return response.data;
  } catch (error) {
    return error.message;
  }
}

// Get user by ID
export async function getUser(userId) {
  try {
    const response = await api.get(`/users/${userId}`, {
      headers: getHeader(),
    });
    return response.data;
  } catch (error) {
    throw error;
  }
}

// Get bookings by user ID
export async function getBookingsByUserId(userId) {
  try {
    const response = await api.get(`/bookings/user/${userId}/bookings`, {
      headers: getHeader(),
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching bookings:', error.message);
    throw new Error('Failed to fetch bookings');
  }
}
