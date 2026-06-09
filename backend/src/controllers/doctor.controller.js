import {
  getAllDoctors,
  getDoctorById as getDoctorFromService,
  createDoctor,
  deleteDoctor,
  updateDoctor,
} from "../services/doctor.service.js";

// ✅ Get all doctors
export const getDoctors = async (req, res) => {
  try {
    const doctors = await getAllDoctors();
    return res.status(200).json(doctors);
  } catch (error) {
    console.error("Get Doctors Error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

// ✅ Get doctor by ID
export const getDoctorById = async (req, res) => {
  try {
    const { id } = req.params;
    const doctor = await getDoctorFromService(id);

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    return res.status(200).json(doctor);
  } catch (error) {
    console.error("Get Doctor Error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

// ✅ Create a new doctor (with specialties)
export const createNewDoctor = async (req, res) => {
  try {
    const { name, specialties, city, price, bio, education } = req.body;

    if (
      typeof name !== "string" ||
      !Array.isArray(specialties) || specialties.length === 0 ||
      typeof city !== "string" ||
      isNaN(Number(price)) ||
      typeof bio !== "string" ||
      typeof education !== "string"
    ) {
      return res.status(400).json({ message: "All fields are required and must be correctly typed" });
    }

    const newDoctor = await createDoctor(name, specialties, city, Number(price), bio, education);
    return res.status(201).json(newDoctor);
  } catch (error) {
    console.error("Create Doctor Error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

// ✅ Delete doctor by ID
export const deleteDoctorById = async (req, res) => {
  try {
    const { id } = req.params;
    const doctor = await getDoctorFromService(id);

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    await deleteDoctor(id);
    return res.status(200).json({ message: "Doctor deleted successfully" });
  } catch (error) {
    console.error("Delete Doctor Error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

// ✅ Update doctor by ID (supports specialties)
export const updateDoctorById = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, specialties, city, price, bio, education } = req.body;

    const doctor = await getDoctorFromService(id);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    if (
      typeof name !== "string" ||
      (specialties && (!Array.isArray(specialties) || specialties.length === 0)) ||
      typeof city !== "string" ||
      isNaN(Number(price)) ||
      typeof bio !== "string" ||
      typeof education !== "string"
    ) {
      return res.status(400).json({ message: "All fields are required and must be correctly typed" });
    }

    const updatedDoctor = await updateDoctor(id, {
      name,
      specialties,
      city,
      price: Number(price),
      bio,
      education,
    });

    return res.status(200).json(updatedDoctor);
  } catch (error) {
    console.error("Update Doctor Error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};
