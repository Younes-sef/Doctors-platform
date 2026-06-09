import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// ✅ Get all users
export const getAllUsers = async () => {
  return prisma.user.findMany({
    orderBy: { createdAt: "desc" },
  });
};

// ✅ Get user by email or id
export const getUser = async (identifier) => {
  return prisma.user.findFirst({
    where: {
      OR: [{ id: identifier }, { email: identifier }],
    },
  });
};

// ✅ Create a new user
export const createUser = async (username, email, hashedPassword, role = "PATIENT") => {
  return prisma.user.create({
    data: {
      username,
      email,
      password: hashedPassword,
      role,
    },
  });
};

// ✅ Delete user by id
export const deleteUser = async (id) => {
  return prisma.user.delete({
    where: { id },
  });
};
