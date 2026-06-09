"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { login } from "@/lib/auth-api";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  const {
    register: formRegister,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setError("");
    try {
      const res = await login(data.email, data.password);
      console.log("✅ Login successful:", res);
      router.push("/dashboard");
    } catch (err) {
      setError("Login failed. Check your credentials.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md mx-auto mt-10">
      <h1 className="text-xl font-bold">Login</h1>

      <input {...formRegister("email")} placeholder="Email" className="border p-2 w-full" />
      {errors.email && <p className="text-red-600">{errors.email.message}</p>}

      <input {...formRegister("password")} placeholder="Password" type="password" className="border p-2 w-full" />
      {errors.password && <p className="text-red-600">{errors.password.message}</p>}

      {error && <p className="text-red-600">{error}</p>}

      <Button type="submit">Login</Button>
    </form>
  );
}
