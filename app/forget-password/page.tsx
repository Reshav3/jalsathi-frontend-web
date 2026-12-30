"use client";

import "reflect-metadata";
import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { ForgotPasswordDto } from "@/lib/dto/forgot-password.dto";
import { apiFetch } from "@/lib/api";
import { FormField } from "@/components/form-field";
import { PortalShell } from "@/components/auth/PortalShell";

export default function ForgotPasswordPage() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordDto>({
    resolver: classValidatorResolver(ForgotPasswordDto),
    defaultValues: { email: "" },
  });

  const handleDemoSelect = (role: "resident" | "technician") => {
    setServerError(null);
    if (role === "resident") {
      setValue("email", "bikash.adhikari@gmail.com", { shouldValidate: true });
    } else {
      setValue("email", "s.shrestha@jalsathi.np", { shouldValidate: true });
    }
  };

  const onSubmit = async (data: ForgotPasswordDto) => {
    setServerError(null);
    setSuccessMessage(null);
    try {
      await apiFetch("/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email: data.email }),
      });
      setSuccessMessage("If an account exists for that email, a reset link has been sent.");
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Unable to send reset link.");
    }
  };

  return (
    <PortalShell activeTab="login" onDemoSelect={handleDemoSelect}>
      <h2 className="text-[28px] font-bold tracking-tight text-[#0F2744]">
        Reset password
      </h2>
      <p className="mt-1 mb-6 text-sm text-[#64748B]">
        Enter your registered email address and we will send password recovery instructions.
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
          {successMessage}
        </div>
      )}
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <FormField
          id="email"
          label="Email Address"
          type="email"
          autoComplete="email"
          placeholder="bikash.adhikari@gmail.com"
          error={errors.email}
          registration={register("email")}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-1 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#12355B] px-5 text-sm font-semibold text-white transition hover:bg-[#1A497A] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Sending link..." : "Send Reset Link ->"}
        </button>
        <div className="pt-2 text-center">
          <Link
            href="/login"
            className="text-xs font-semibold text-[#1D6396] hover:underline"
          >
            Back to sign in
          </Link>
        </div>
      </form>
    </PortalShell>
  );
}