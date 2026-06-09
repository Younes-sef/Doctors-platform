import axios from "axios";

const API_URL = "http://localhost:4000/api/doctors";

// ✅ Get all doctors
export const getDoctors = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error: any) {
    console.error("❌ Error fetching doctors:", error.response?.data);
    throw new Error(error.response?.data?.message || "Failed to fetch doctors");
  }
};

// ✅ Get doctor by ID
export const getDoctorById = async (id: string) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error: any) {
    console.error("❌ Error fetching doctor:", error.response?.data);
    throw new Error(error.response?.data?.message || "Failed to fetch doctor");
  }
};

// ✅ Create a new doctor (with multiple specialties)
export const createDoctor = async (doctorData: {
  name: string;
  specialties: string[]; // <== corrected from `specialty: string`
  city: string;
  price: number;
  bio: string;
  education: string;
}) => {
  try {
    const response = await axios.post(API_URL, doctorData);
    return response.data;
  } catch (error: any) {
    console.error("❌ Error creating doctor:", error.response?.data);
    throw new Error(error.response?.data?.message || "Failed to create doctor");
  }
};

// ✅ Update a doctor
export const updateDoctor = async (
  id: string,
  doctorData: {
    name: string;
    specialties?: string[]; // optional update
    city: string;
    price: number;
    bio: string;
    education: string;
  }
) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, doctorData);
    return response.data;
  } catch (error: any) {
    console.error("❌ Error updating doctor:", error.response?.data);
    throw new Error(error.response?.data?.message || "Failed to update doctor");
  }
};

// ✅ Delete a doctor
export const deleteDoctor = async (id: string) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  } catch (error: any) {
    console.error("❌ Error deleting doctor:", error.response?.data);
    throw new Error(error.response?.data?.message || "Failed to delete doctor");
  }
};
