"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { register as registerUser } from "@/lib/auth-api";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const registerSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["PATIENT", "DOCTOR", "ADMIN"]),
});

type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: "PATIENT" },
  });

  const onSubmit = async (data: RegisterFormData) => {
    setError("");
    try {
      const res = await registerUser(
        data.name,
        data.email,
        data.password,
        data.role
      );
      console.log("✅ Registration successful:", res);
      router.push("/login");
    } catch (err: any) {
      setError(err.message || "Registration failed.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md mx-auto mt-10">
      <h1 className="text-xl font-bold">Register</h1>

      <input {...register("name")} placeholder="Name" className="border p-2 w-full rounded" />
      {errors.name && <p className="text-red-600">{errors.name.message}</p>}

      <input {...register("email")} placeholder="Email" className="border p-2 w-full rounded" />
      {errors.email && <p className="text-red-600">{errors.email.message}</p>}

      <input {...register("password")} type="password" placeholder="Password" className="border p-2 w-full rounded" />
      {errors.password && <p className="text-red-600">{errors.password.message}</p>}

      <label className="block">
        <span className="text-sm font-medium">Role</span>
        <select {...register("role")} className="border p-2 w-full mt-1 rounded">
          <option value="PATIENT">Patient</option>
          <option value="DOCTOR">Doctor</option>
          <option value="ADMIN">Admin</option>
        </select>
      </label>
      {errors.role && <p className="text-red-600">{errors.role.message}</p>}

      {error && <p className="text-red-600">{error}</p>}

      <Button type="submit" className="w-full">Register</Button>
    </form>
  );
}
