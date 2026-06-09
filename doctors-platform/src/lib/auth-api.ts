import axios from "axios";

const API_BASE_URL = "http://localhost:4000/api/auth";
//login
export const login = async (email: string, password: string) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/login`, {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    throw new Error("Login failed");
  }
};

//register
export const register = async (
  name: string,
  email: string,
  password: string,
  role: "PATIENT" | "DOCTOR" | "ADMIN" = "PATIENT"
) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/register`, {
      username: name,                // ✅ backend expects 'username'
      email,
      password,
      role: role.toUpperCase(),     // ✅ must be uppercase for Prisma enum
    });
    return response.data;
  } catch (error: any) {
    console.error("❌ Backend error:", error.response?.data);
    throw new Error(
      error.response?.data?.message || "Registration failed"
    );
  }
};