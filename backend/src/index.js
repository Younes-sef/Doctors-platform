import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRoutes from "./routes/user.route.js";
import doctorRoutes from "./routes/doctor.route.js";
 // ✅ correct default import

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// ✅ Don't use registerUser directly here
app.use("/api/auth",userRoutes);
app.use("/api/doctors", doctorRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
