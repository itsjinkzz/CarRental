import axios from "axios";
import { message } from "antd";

// Define the API base URL using the environment variable
const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:8000";

// Helper function to get auth headers
const getAuthHeaders = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user?.token ? { Authorization: `Bearer ${user.token}` } : {};
};

export const userLogin = (reqObj) => async (dispatch) => {
  dispatch({ type: "LOADING", payload: true });

  try {
    const response = await axios.post(`${apiUrl}/api/users/login`, reqObj);
    
    if (response.data.success && response.data.token) {
      const { token, user } = response.data;
      localStorage.setItem("user", JSON.stringify({ ...user, token }));
      message.success("Login successful");
      dispatch({ type: "LOADING", payload: false });
      setTimeout(() => {
        window.location.href = "/";
      }, 500);
    } else {
      throw new Error("Invalid response from server");
    }
  } catch (error) {
    console.error("Login error:", error);
    const errorMsg = error.response?.data?.error || "Invalid email or password";
    message.error(errorMsg);
    dispatch({ type: "LOADING", payload: false });
  }
};

export const userRegister = (reqObj) => async (dispatch) => {
  dispatch({ type: "LOADING", payload: true });

  try {
    const response = await axios.post(`${apiUrl}/api/users/register`, reqObj);
    
    if (response.data.success) {
      message.success("Registration successful! Please login.");
      setTimeout(() => {
        window.location.href = "/login";
      }, 500);
    }

    dispatch({ type: "LOADING", payload: false });
  } catch (error) {
    console.error("Registration error:", error);
    const errorMsg = error.response?.data?.error || 
                     error.response?.data?.errors?.[0]?.msg ||
                     "Registration failed. Please try again.";
    message.error(errorMsg);
    dispatch({ type: "LOADING", payload: false });
  }
};

export { getAuthHeaders };