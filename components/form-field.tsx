"use client";

import type { ReactNode } from "react";
import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

interface FormFieldProps {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  hint?: string;
  error?: FieldError;
  registration: UseFormRegisterReturn;
  rightSlot?: ReactNode;
}

export function FormField({
  id,
  label,
  type = "text",
  placeholder,
  autoComplete,
  hint,
  error,
  registration,
  rightSlot,
}: FormFieldProps) {
  const describedBy = error
    ? `${id}-error`
    : hint
      ? `${id}-hint`
      : undefined;

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-semibold text-[#334155]"
      >
        {label}
      </label>
      <div className="relative flex items-center">
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          {...registration}
          className={`h-11 w-full rounded-md border bg-white px-3.5 text-sm text-[#0F2744] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 ${
            rightSlot ? "pr-16" : ""
          } ${
            error
              ? "border-red-400 focus:border-red-500 focus:ring-red-100"
              : "border-[#CBD5E1] focus:border-[#12355B] focus:ring-[#12355B]/15"
          }`}
        />
        {rightSlot && (
          <div className="absolute right-2 flex items-center">{rightSlot}</div>
        )}
      </div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-red-600">
          {error.message}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1 text-xs text-[#64748B]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}