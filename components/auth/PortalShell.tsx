"use client";

import type { ReactNode } from "react";
import Link from "next/link";

interface PortalShellProps {
  activeTab: "login" | "register";
  children: ReactNode;
  onDemoSelect?: (role: "resident" | "technician") => void;
}

function WaterDropIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3.25C12 3.25 5.5 10.6 5.5 15.1A6.5 6.5 0 0 0 18.5 15.1C18.5 10.6 12 3.25 12 3.25Z" />
    </svg>
  );
}

export function PortalShell({
  activeTab,
  children,
  onDemoSelect,
}: PortalShellProps) {
  const loginTabClass =
    activeTab === "login"
      ? "border-b-2 py-3 text-center transition border-[#12355B] bg-white text-[#0F2744]"
      : "border-b-2 py-3 text-center transition border-transparent text-[#64748B] hover:text-[#0F2744]";

  const registerTabClass =
    activeTab === "register"
      ? "border-b-2 py-3 text-center transition border-[#12355B] bg-white text-[#0F2744]"
      : "border-b-2 py-3 text-center transition border-transparent text-[#64748B] hover:text-[#0F2744]";

  return (
    <div className="min-h-dvh bg-[#DCEBF7] p-3 text-[#0F2744] sm:p-6">
      <div className="mx-auto flex min-h-[calc(100dvh-1.5rem)] max-w-[1160px] flex-col justify-between border border-[#CBD5E1] bg-[#EEF4F9] px-5 py-5 sm:min-h-[calc(100dvh-3rem)] sm:px-9 sm:py-7">
        <header className="flex flex-wrap items-center justify-between gap-4 pb-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#12355B] text-white">
              <WaterDropIcon className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[20px] font-bold leading-tight tracking-tight text-[#0F2744]">
                  JalSathi
                </span>
                <span className="rounded bg-[#E3EEF8] px-1.5 py-0.5 text-[10px] font-semibold text-[#2A6496]">
                  Nepal
                </span>
              </div>
              <p className="text-xs text-[#5A6B7C]">
                Kathmandu Valley Community Water Portal
              </p>
            </div>
          </Link>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#5A6B7C]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#2A6496]">
              <WaterDropIcon className="h-3.5 w-3.5" />
              KUKL Verified Portal
            </span>
            <span>Helpline: 1660-01-24000</span>
          </div>
        </header>

        <main className="grid flex-1 items-stretch gap-6 lg:grid-cols-[1.02fr_1fr]">
          <section className="flex flex-col justify-between rounded-xl border border-[#DCE5EE] bg-white p-7 sm:p-9">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#1D6396]">
                <span className="h-2 w-2 rounded-full bg-[#1D6396]" />
                Municipal Water Services
              </div>

              <h1 className="mt-4 text-[34px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0F2744] sm:text-[42px]">
                Clean, reliable community water services.
              </h1>

              <p className="mt-4 max-w-[44ch] text-[15px] leading-relaxed text-[#526273]">
                Connecting Kathmandu Valley residents with transparent pipeline
                distribution times, verified water tankers, and instant ward
                updates.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3.5">
                <div className="rounded-lg border border-[#E6EDF4] bg-[#F6F9FC] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#6B7C8D]">
                    Wards Active
                  </p>
                  <p className="mt-1.5 text-[30px] font-extrabold leading-none text-[#0F2744]">
                    68
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-[#2C78B0]">
                    Valley coverage
                  </p>
                </div>

                <div className="rounded-lg border border-[#E6EDF4] bg-[#F6F9FC] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#6B7C8D]">
                    On-Time Schedule
                  </p>
                  <p className="mt-1.5 text-[30px] font-extrabold leading-none text-[#0F2744]">
                    94.2%
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-[#2E9E6B]">
                    Daily adherence
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3 rounded-lg border border-[#E6EDF4] bg-[#F6F9FC] px-4 py-3 text-xs leading-relaxed text-[#5A6B7C]">
              <WaterDropIcon className="h-4 w-4 shrink-0 text-[#2C78B0]" />
              <span>
                Regular water testing and pressure telemetry updated hourly
                across all participating municipalities.
              </span>
            </div>
          </section>

          <section className="flex flex-col justify-between rounded-xl border border-[#DCE5EE] bg-white p-7 sm:p-9">
            <div>
              <div className="mb-7 grid grid-cols-2 border-b border-[#E2E8F0] bg-[#F8FAFC] text-sm font-semibold">
                <Link href="/login" className={loginTabClass}>
                  Sign In
                </Link>
                <Link href="/register" className={registerTabClass}>
                  New Resident Registration
                </Link>
              </div>

              {children}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#E6EDF4] bg-[#F6F9FC] px-3.5 py-2.5 text-[11px] text-[#64748B]">
              <span>Testing the portal?</span>
              <div className="flex items-center gap-2 font-semibold text-[#1D6396]">
                <button
                  type="button"
                  onClick={() => onDemoSelect?.("resident")}
                  className="cursor-pointer hover:underline"
                >
                  Demo Resident
                </button>
                <span className="text-[#94A3B8]">|</span>
                <button
                  type="button"
                  onClick={() => onDemoSelect?.("technician")}
                  className="cursor-pointer hover:underline"
                >
                  Technician
                </button>
              </div>
            </div>
          </section>
        </main>

        <footer className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-2 text-[11px] text-[#5A6B7C]">
          <p>
            National Water Supply and Sanitation Governance Framework -
            Government of Nepal
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <span>KUKL Service Standards</span>
            <span>|</span>
            <span>Ward Water Committee By-laws</span>
            <span>|</span>
            <span>Grievance Redressal (16600124000)</span>
          </div>
        </footer>
      </div>
    </div>
  );
}