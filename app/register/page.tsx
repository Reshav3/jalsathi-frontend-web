"use client";

import "reflect-metadata";
import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { RegisterDto } from "@/lib/dto/register.dto";
import { apiFetch } from "@/lib/api";
import { FormField } from "@/components/form-field";
import { PortalShell } from "@/components/auth/PortalShell";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RegisterDto>({
    resolver: classValidatorResolver(RegisterDto),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  const handleDemoSelect = (role: "resident" | "technician") => {
    setServerError(null);
    if (role === "resident") {
      setValue("name", "Bikash Adhikari", { shouldValidate: true });
      setValue("email", "bikash.adhikari@gmail.com", { shouldValidate: true });
    } else {
      setValue("name", "S. Shrestha", { shouldValidate: true });
      setValue("email", "s.shrestha@jalsathi.np", { shouldValidate: true });
    }
  };

  const onSubmit = async (data: RegisterDto) => {
    setServerError(null);
    setSuccessMessage(null);
    try {
      await apiFetch("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          password: data.password,
        }),
      });
      setSuccessMessage("Account created! You can now sign in.");
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Unable to register."
      );
    }
  };

  return (
    <PortalShell activeTab="register" onDemoSelect={handleDemoSelect}>
      <h2 className="text-[28px] font-bold tracking-tight text-[#0F2744]">
        Create resident account
      </h2>
      <p className="mt-1 mb-6 text-sm text-[#64748B]">
        Register with your email to track ward supply schedules and requests.
      </p>
      {serverError && (
        <div
          role="alert"
          className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
        >
          {serverError}
        </div>
      )}
      {successMessage && (
        <div
          role="status"
          className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-700"
        >
          {successMessage}{" "}
          <Link href="/login" className="font-semibold underline">
            Go to sign in
          </Link>
        </div>
      )}
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <FormField
          id="name"
          label="Full Name"
          type="text"
          autoComplete="name"
          placeholder="Bikash Adhikari"
          error={errors.name}
          registration={register("name")}
        />
        <FormField
          id="email"
          label="Email Address"
          type="email"
          autoComplete="email"
          placeholder="bikash.adhikari@gmail.com"
          error={errors.email}
          registration={register("email")}
        />
        <FormField
          id="password"
          label="Password"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          placeholder="At least 8 characters"
          hint="Use at least 8 characters with one letter and one number."
          error={errors.password}
          registration={register("password")}
          rightSlot={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="cursor-pointer rounded px-2 py-1 text-xs font-semibold text-[#64748B] hover:text-[#0F2744]"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          }
        />
        <FormField
          id="confirmPassword"
          label="Confirm Password"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          placeholder="Re-enter your password"
          error={errors.confirmPassword}
          registration={register("confirmPassword")}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#12355B] px-5 text-sm font-semibold text-white transition hover:bg-[#1A497A] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Creating account..." : "Create Account ->"}
        </button>
      </form>
    </PortalShell>
  );
}