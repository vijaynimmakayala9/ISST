import React, { useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import { errorText } from "../../api/axiosInstance";
import { jobApi } from "./jobApi";
import { JOB_TYPES } from "./jobTypes";

const textFields = [
  ["role", "Job title"],
  ["company", "Company"],
  ["location", "Location"],
  ["tag", "Tag"],
  ["experience", "Experience"],
  ["salaryLabel", "Salary"],
  ["applyUrl", "Application URL"],
  ["description", "Description"],
];

export default function AddEditJob({
  categories,
  levels,
  item,
  onClose,
  onSaved,
}) {
  const [form, setForm] = useState(() => ({
    categoryId: categories[0]?._id || "",
    jobType: JOB_TYPES[0],
    isActive: true,
    targets: [{ level: "", course: "", branch: "" }],
    responsibilities: [],
    skills: [],
    ...item,
  }));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const change = (field, value) =>
    setForm((current) => ({ ...current, [field]: value }));
  const setTargets = (targets) => change("targets", targets);
  const updateTarget = (i, key, v) =>
    setTargets(
      (form.targets || []).map((t, j) =>
        j === i
          ? {
              ...t,
              [key]: v,
              ...(key === "level"
                ? { course: "", branch: "" }
                : key === "course"
                  ? { branch: "" }
                  : {}),
            }
          : t,
      ),
    );
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    setError("");
    const values = Object.fromEntries(
      textFields.map(([key]) => [key, (form[key] || "").trim()]),
    );
    if (textFields.some(([key]) => !values[key])) {
      setError("Complete all required fields.");
      return;
    }
    if (!/^https?:\/\//i.test(values.applyUrl)) {
      setError("The application URL must start with http:// or https://.");
      return;
    }
    const targets = (form.targets || []).map(({ level, course, branch }) => ({
      level,
      ...(course ? { course } : {}),
      ...(course && branch ? { branch } : {}),
    }));
    if (
      !targets.length ||
      targets.some(({ level }) => !level) ||
      new Set(targets.map((target) => JSON.stringify(target))).size !==
        targets.length
    ) {
      setError(
        "Add at least one education target, select its level, and remove duplicates.",
      );
      return;
    }
    const payload = {
      ...values,
      targets,
      categoryId: form.categoryId,
      jobType: form.jobType,
      isActive: form.isActive,
      responsibilities: (form.responsibilities || [])
        .map((s) => s.trim())
        .filter(Boolean),
      skills: (form.skills || []).map((s) => s.trim()).filter(Boolean),
    };
    setBusy(true);
    try {
      if (item) await jobApi.update({ ...payload, jobId: item._id });
      else await jobApi.create(payload);
      onSaved();
    } catch (failure) {
      setError(errorText(failure));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4">
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="job-editor-title"
        onSubmit={submit}
        className="panel max-h-full w-full max-w-3xl space-y-5 overflow-auto"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 id="job-editor-title" className="text-xl font-bold">
            {item ? "Edit job" : "Add job"}
          </h2>
          <button
            type="button"
            className="btn-secondary"
            aria-label="Close"
            onClick={onClose}
            disabled={busy}
          >
            <X size={18} />
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold">
            Category *
            <select
              className="field mt-1"
              required
              value={form.categoryId}
              onChange={(e) => change("categoryId", e.target.value)}
            >
              <option value="">Choose a category</option>
              {categories.map((category) => (
                <option key={category._id} value={category._id}>
                  {category.title}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold">
            Job type *
            <select
              className="field mt-1"
              required
              value={form.jobType}
              onChange={(e) => change("jobType", e.target.value)}
            >
              {JOB_TYPES.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </label>
          {textFields.map(([key, label]) => (
            <label
              key={key}
              className={`text-sm font-semibold ${key === "description" ? "sm:col-span-2" : ""}`}
            >
              {label} *
              {key === "description" ? (
                <textarea
                  className="field mt-1"
                  rows={4}
                  required
                  value={form[key] || ""}
                  onChange={(e) => change(key, e.target.value)}
                />
              ) : (
                <input
                  className="field mt-1"
                  type={key === "applyUrl" ? "url" : "text"}
                  required
                  value={form[key] || ""}
                  onChange={(e) => change(key, e.target.value)}
                />
              )}
            </label>
          ))}
          {[
            ["responsibilities", "Responsibilities"],
            ["skills", "Skills"],
          ].map(([key, label]) => (
            <label key={key} className="text-sm font-semibold">
              {label} (one per line)
              <textarea
                className="field mt-1"
                rows={4}
                value={(form[key] || []).join("\n")}
                onChange={(e) => change(key, e.target.value.split("\n"))}
              />
            </label>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input
            type="checkbox"
            checked={form.isActive !== false}
            onChange={(e) => change("isActive", e.target.checked)}
          />{" "}
          Active job
        </label>
        <section className="space-y-3">
          <div className="flex justify-between items-center">
            <b className="text-sm">Audience targets *</b>
            <button
              type="button"
              className="btn-secondary"
              onClick={() =>
                setTargets([
                  ...(form.targets || []),
                  { level: "", course: "", branch: "" },
                ])
              }
            >
              <Plus size={15} />
              Add target
            </button>
          </div>
          {(form.targets || []).map((t, i) => {
            const level = levels.find((x) => x.name === t.level);
            const course = level?.courses?.find((x) => x.name === t.course);
            return (
              <div
                key={i}
                className="grid sm:grid-cols-4 gap-2 bg-indigo-50 p-3 rounded-xl"
              >
                <select
                  className="field"
                  required
                  aria-label="Education level"
                  value={t.level || ""}
                  onChange={(e) => updateTarget(i, "level", e.target.value)}
                >
                  <option value="">Education level</option>
                  {levels.map((l) => (
                    <option key={l._id} value={l.name}>
                      {l.name}
                    </option>
                  ))}
                </select>
                <select
                  className="field"
                  aria-label="Course"
                  disabled={!t.level}
                  value={t.course || ""}
                  onChange={(e) => updateTarget(i, "course", e.target.value)}
                >
                  <option value="">All courses</option>
                  {level?.courses?.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <select
                  className="field"
                  aria-label="Branch"
                  disabled={!t.course}
                  value={t.branch || ""}
                  onChange={(e) => updateTarget(i, "branch", e.target.value)}
                >
                  <option value="">All branches</option>
                  {course?.branches?.map((b) => (
                    <option key={b.name} value={b.name}>
                      {b.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="btn-secondary"
                  aria-label="Remove target"
                  onClick={() =>
                    setTargets((form.targets || []).filter((_, j) => j !== i))
                  }
                >
                  <Trash2 size={15} />
                </button>
              </div>
            );
          })}
        </section>
        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <button
            type="button"
            className="btn-secondary"
            onClick={onClose}
            disabled={busy}
          >
            Cancel
          </button>
          <button className="btn-primary" disabled={busy}>
            {busy ? "Saving…" : "Save changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
