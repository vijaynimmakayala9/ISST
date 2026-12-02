import React, { useEffect, useState } from "react";
import { errorText } from "../../api/axiosInstance";
import { jobApi } from "./jobApi";

export default function SingleJob({ item, onClose, onEdit }) {
  const [job, setJob] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    jobApi
      .get(item._id)
      .then((result) => {
        if (!result) throw Error("Job details are unavailable.");
        if (active) setJob(result);
      })
      .catch((failure) => {
        if (active) setError(errorText(failure));
      });
    return () => {
      active = false;
    };
  }, [item._id]);

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="job-details-title"
        className="panel max-h-full w-full max-w-2xl space-y-5 overflow-auto"
      >
        <header>
          <h2 id="job-details-title" className="text-xl font-bold">
            {job?.role || item.role}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {job?.company || item.company}
          </p>
        </header>
        {error && (
          <p role="alert" className="text-red-700">
            {error}
          </p>
        )}
        {!job && !error && <p role="status">Loading job details…</p>}
        {job && (
          <>
            <dl className="grid gap-3 sm:grid-cols-2">
              {[
                ["Location", job.location],
                ["Job type", job.jobType],
                ["Experience", job.experience],
                ["Salary", job.salaryLabel],
                ["Tag", job.tag],
                ["Status", job.isActive === false ? "Inactive" : "Active"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-indigo-50 p-3">
                  <dt className="text-xs font-semibold text-indigo-800">
                    {label}
                  </dt>
                  <dd className="mt-1 break-words">{value || "—"}</dd>
                </div>
              ))}
            </dl>
            <p className="whitespace-pre-wrap break-words text-sm">
              {job.description}
            </p>
            {[
              ["Responsibilities", job.responsibilities],
              ["Skills", job.skills],
              [
                "Education targets",
                job.targets?.map(({ level, course, branch }) =>
                  [level, course, branch].filter(Boolean).join(" / "),
                ),
              ],
            ].map(
              ([label, values]) =>
                Boolean(values?.length) && (
                  <div key={label}>
                    <h3 className="font-semibold">{label}</h3>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                      {values.map((value, index) => (
                        <li key={index}>{value}</li>
                      ))}
                    </ul>
                  </div>
                ),
            )}
            {/^https?:\/\//i.test(job.applyUrl || "") && (
              <a
                className="text-sm font-semibold text-indigo-700 underline"
                href={job.applyUrl}
                target="_blank"
                rel="noreferrer"
              >
                Open application link
              </a>
            )}
          </>
        )}
        <footer className="flex justify-end gap-2">
          <button className="btn-secondary" onClick={onClose}>
            Close
          </button>
          {job && (
            <button className="btn-primary" onClick={() => onEdit(job)}>
              Edit
            </button>
          )}
        </footer>
      </section>
    </div>
  );
}
