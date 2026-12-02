import SectionHero from "../../components/common/SectionHero";
import React, { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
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

  return (
    <div className="space-y-6">
      <SectionHero
        title="Admin Profile"
        actionLabel={error ? "Retry" : "Refresh"}
        onAction={() => setRevision((value) => value + 1)}
        actionIcon={<RefreshCw size={16} />}
        actionDisabled={loading}
      />
      <section className="panel space-y-4" aria-label="Account details">
        {loading && <p role="status">Loading profile…</p>}
        {error && (
          <p role="alert" className="text-red-700">
            {error}
          </p>
        )}
        {admin && (
          <dl className="grid gap-4 sm:grid-cols-2">
            {[
              ["Name", admin.name],
              ["Email", admin.email],
              ["Mobile", admin.mobile],
              ["Account ID", admin._id],
              ["Created", dateLabel(admin.createdAt)],
              ["Last updated", dateLabel(admin.updatedAt)],
            ].map(([label, value]) => (
              <div
                key={label}
                className="min-w-0 rounded-xl border border-indigo-100 bg-indigo-50 p-4"
              >
                <dt className="text-sm font-semibold text-indigo-800">
                  {label}
                </dt>
                <dd className="mt-1 break-words text-slate-800">
                  {value || "—"}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </section>
    </div>
  );
}
