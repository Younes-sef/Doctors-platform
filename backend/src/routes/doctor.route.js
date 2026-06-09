import express from "express";
import { getDoctors,getDoctorById,createNewDoctor,deleteDoctorById,updateDoctorById } from "../controllers/doctor.controller.js";

const router = express.Router();

// routes/doctor.route.js
router.get("/", getDoctors);
router.get("/:id", getDoctorById);
router.post("/", createNewDoctor);
router.delete("/:id", deleteDoctorById);
router.put("/:id", updateDoctorById);


export default router;
