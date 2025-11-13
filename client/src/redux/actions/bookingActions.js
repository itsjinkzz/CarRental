import axios from "axios";
import { message } from "antd";

// Define the API base URL using the environment variable
const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:8000";

// Helper function to get auth headers
const getAuthHeaders = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user?.token ? { Authorization: `Bearer ${user.token}` } : {};
};

export const bookCar = (reqObj) => async (dispatch) => {
  dispatch({ type: "LOADING", payload: true });

  try {
    await axios.post(`${apiUrl}/api/bookings/bookcar`, reqObj, {
      headers: getAuthHeaders(),
    });

    dispatch({ type: "LOADING", payload: false });
    message.success("Your car booked successfully");
    setTimeout(() => {
      window.location.href = "/userbookings";
    }, 500);
  } catch (error) {
    console.error("Booking error:", error);
    const errorMsg = error.response?.data?.error || "Booking failed. Please try again.";
    dispatch({ type: "LOADING", payload: false });
    message.error(errorMsg);
  }
};

export const getAllBookings = () => async (dispatch) => {
  dispatch({ type: "LOADING", payload: true });

  try {
    const response = await axios.get(`${apiUrl}/api/bookings/getallbookings`, {
      headers: getAuthHeaders(),
    });
    const bookings = response.data.bookings || response.data;
    dispatch({ type: "GET_ALL_BOOKINGS", payload: bookings });
    dispatch({ type: "LOADING", payload: false });
  } catch (error) {
    console.error("Get bookings error:", error);
    message.error(error.response?.data?.error || "Failed to fetch bookings");
    dispatch({ type: "LOADING", payload: false });
  }
};