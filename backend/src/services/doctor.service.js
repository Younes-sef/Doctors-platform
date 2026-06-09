// doctorService.js
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// ✅ Get all doctors (with specialties)
export const getAllDoctors = async () => {
  return prisma.doctor.findMany({
    include: { specialties: true },
    orderBy: { createdAt: "desc" },
  });
};

// ✅ Get doctor by ID
export const getDoctorById = async (id) => {
  return prisma.doctor.findUnique({
    where: { id },
    include: { specialties: true },
  });
};

// ✅ Create a new doctor (with specialties)
export const createDoctor = async (name, specialties, city, price, bio, education) => {
  return prisma.doctor.create({
    data: {
      name,
      city,
      price,
      bio,
      education,
      specialties: {
        connectOrCreate: specialties.map((specName) => ({
          where: { name: specName },
          create: { name: specName },
        })),
      },
    },
    include: { specialties: true },
  });
};

// ✅ Update doctor (partial update + specialties optional)
export const updateDoctor = async (id, data) => {
  const { specialties, ...rest } = data;

  const updatePayload = {
    where: { id },
    data: {
      ...rest,
    },
    include: { specialties: true },
  };

  if (Array.isArray(specialties)) {
    updatePayload.data.specialties = {
      set: [], // clear existing
      connectOrCreate: specialties.map((specName) => ({
        where: { name: specName },
        create: { name: specName },
      })),
    };
  }

  return prisma.doctor.update(updatePayload);
};

// ✅ Delete doctor by ID
export const deleteDoctor = async (id) => {
  return prisma.doctor.delete({
    where: { id },
  });
};
