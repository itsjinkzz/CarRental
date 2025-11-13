import axios from "axios";
import { message } from "antd";

// Define the API base URL using the environment variable
const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:8000";

// Helper function to get auth headers
const getAuthHeaders = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user?.token ? { Authorization: `Bearer ${user.token}` } : {};
};

export const getAllCars = () => async (dispatch) => {
  dispatch({ type: "LOADING", payload: true });

  try {
    const response = await axios.get(`${apiUrl}/api/cars/getallcars`, {
      headers: getAuthHeaders(),
    });
    const cars = response.data.cars || response.data;
    dispatch({ type: "GET_ALL_CARS", payload: cars });
    dispatch({ type: "LOADING", payload: false });
  } catch (error) {
    console.error("Get cars error:", error);
    message.error(error.response?.data?.error || "Failed to fetch cars");
    dispatch({ type: "LOADING", payload: false });
  }
};

export const addCar = (reqObj) => async (dispatch) => {
  dispatch({ type: "LOADING", payload: true });

  try {
    await axios.post(`${apiUrl}/api/cars/addcar`, reqObj, {
      headers: getAuthHeaders(),
    });

    dispatch({ type: "LOADING", payload: false });
    message.success("New car added successfully");
    setTimeout(() => {
      window.location.href = "/admin";
    }, 500);
  } catch (error) {
    console.error("Add car error:", error);
    message.error(error.response?.data?.error || "Failed to add car");
    dispatch({ type: "LOADING", payload: false });
  }
};

export const editCar = (reqObj) => async (dispatch) => {
  dispatch({ type: "LOADING", payload: true });

  try {
    await axios.put(`${apiUrl}/api/cars/editcar`, reqObj, {
      headers: getAuthHeaders(),
    });

    dispatch({ type: "LOADING", payload: false });
    message.success("Car details updated successfully");
    setTimeout(() => {
      window.location.href = "/admin";
    }, 500);
  } catch (error) {
    console.error("Edit car error:", error);
    message.error(error.response?.data?.error || "Failed to update car");
    dispatch({ type: "LOADING", payload: false });
  }
};

export const deleteCar = (reqObj) => async (dispatch) => {
  dispatch({ type: "LOADING", payload: true });

  try {
    await axios.post(`${apiUrl}/api/cars/deletecar`, reqObj, {
      headers: getAuthHeaders(),
    });

    dispatch({ type: "LOADING", payload: false });
    message.success("Car deleted successfully");
    setTimeout(() => {
      window.location.reload();
    }, 500);
  } catch (error) {
    console.error("Delete car error:", error);
    message.error(error.response?.data?.error || "Failed to delete car");
    dispatch({ type: "LOADING", payload: false });
  }
};