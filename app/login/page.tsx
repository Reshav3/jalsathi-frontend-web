"use client";

import "reflect-metadata";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LoginDto } from "@/lib/dto/login.dto";
import { apiFetch } from "@/lib/api";
import { FormField } from "@/components/form-field";
import { PortalShell } from "@/components/auth/PortalShell";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginDto>({
    resolver: classValidatorResolver(LoginDto),
    defaultValues: { email: "", password: "" },
  });

  const handleDemoSelect = (role: "resident" | "technician") => {
    setServerError(null);
    if (role === "resident") {
      setValue("email", "bikash.adhikari@gmail.com", { shouldValidate: true });
    } else {
      setValue("email", "s.shrestha@jalsathi.np", { shouldValidate: true });
    }
  };

  const onSubmit = async (data: LoginDto) => {
    setServerError(null);
    try {
      await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: data.email, password: data.password }),
      });
      router.push("/");
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Unable to sign in.");
    }
  };

  return (
    <PortalShell activeTab="login" onDemoSelect={handleDemoSelect}>
      <h2 className="text-[28px] font-bold tracking-tight text-[#0F2744]">
        Welcome back
      </h2>
      <p className="mt-1 mb-6 text-sm text-[#64748B]">
        Sign in to monitor ward water schedules, tank alerts, and requests.
      </p>
      {serverError && (
        <div
          role="alert"
          className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
        >
          {serverError}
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
        <FormField
          id="password"
          label="Password"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          placeholder="Enter your password"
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
        <div className="flex justify-end">
          <Link
            href="/forget-password"
            className="text-xs font-semibold text-[#1D6396] hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-1 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#12355B] px-5 text-sm font-semibold text-white transition hover:bg-[#1A497A] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Signing in..." : "Sign In ->"}
        </button>
      </form>
    </PortalShell>
  );
}