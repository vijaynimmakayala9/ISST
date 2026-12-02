import SectionHero from "../../components/common/SectionHero";
import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  CalendarDays,
  Clock3,
  Fingerprint,
  Mail,
  Phone,
  RefreshCw,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { errorText } from "../../api/axiosInstance";
import { getAdminProfile } from "./adminProfileApi";

const dateLabel = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString();
};

export default function AdminProfilePage() {
  const [admin, setAdmin] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    getAdminProfile(controller.signal)
      .then((profile) => {
        if (!controller.signal.aborted) setAdmin(profile);
      })
      .catch((failure) => {
        if (!controller.signal.aborted) setError(errorText(failure));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [revision]);

  const name = admin?.name?.trim() || "Administrator";
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const fields = [
    ["Name", admin?.name, UserRound, "bg-violet-100 text-violet-700"],
    ["Email", admin?.email, Mail, "bg-sky-100 text-sky-700"],
    ["Mobile", admin?.mobile, Phone, "bg-teal-100 text-teal-700"],
    ["Account ID", admin?._id, Fingerprint, "bg-indigo-100 text-indigo-700"],
    [
      "Created",
      dateLabel(admin?.createdAt),
      CalendarDays,
      "bg-amber-100 text-amber-800",
    ],
    [
      "Last updated",
      dateLabel(admin?.updatedAt),
      Clock3,
      "bg-rose-100 text-rose-700",
    ],
  ];

  return (
    <div className="space-y-6">
      <SectionHero
        title="Admin Profile"
        actionLabel={error ? "Retry" : "Refresh"}
        onAction={() => setRevision((value) => value + 1)}
        actionIcon={
          <RefreshCw
            size={16}
            className={loading ? "motion-safe:animate-spin" : undefined}
          />
        }
        actionDisabled={loading}
        illustration={
          <ShieldCheck
            size={112}
            strokeWidth={1}
            className="text-indigo-200/80"
          />
        }
      />

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle size={18} className="shrink-0" aria-hidden="true" />
          <span className="min-w-0 break-words">{error}</span>
        </div>
      )}

      {loading && (
        <p role="status" className="text-sm text-indigo-700">
          {admin ? "Refreshing profile…" : "Loading profile…"}
        </p>
      )}

      {admin && (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <section
            aria-label="Account summary"
            className="relative isolate flex min-w-0 flex-col items-center overflow-hidden rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-violet-100 px-5 py-8 text-center shadow-sm lg:self-start"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 -z-10 h-44 w-44 rounded-full border-[24px] border-indigo-200/40"
            />
            <div
              aria-hidden="true"
              className="grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-indigo-500 to-violet-700 text-3xl font-bold text-white shadow-md shadow-indigo-200 ring-4 ring-white"
            >
              {initials}
            </div>
            <h2 className="mt-5 w-full break-words text-2xl font-bold text-slate-900">
              {name}
            </h2>
            {admin.email && (
              <p className="mt-1 w-full break-all text-sm text-slate-600">
                {admin.email}
              </p>
            )}
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1.5 text-xs font-semibold text-indigo-800">
              <ShieldCheck size={14} aria-hidden="true" /> Administrator
            </span>
          </section>

          <section
            aria-labelledby="account-details-title"
            className="min-w-0 rounded-3xl border border-indigo-100 bg-white p-4 shadow-sm sm:p-6"
          >
            <h2
              id="account-details-title"
              className="mb-4 text-lg font-bold text-slate-900"
            >
              Account details
            </h2>
            <dl className="grid gap-3 sm:grid-cols-2">
              {fields.map(([label, value, Icon, color]) => (
                <div
                  key={label}
                  className="flex min-w-0 items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3 sm:p-4"
                >
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${color}`}
                  >
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold text-slate-600">
                      {label}
                    </dt>
                    <dd className="mt-1 break-words text-sm font-medium text-slate-900">
                      {value || "—"}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </section>
        </div>
      )}
    </div>
  );
}
