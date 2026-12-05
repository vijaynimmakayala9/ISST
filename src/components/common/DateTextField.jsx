import React from "react";

export default function DateTextField({ label, value, onChange, required }) {
  const text = value ?? "";
  const selectedDate = /^\d{4}-\d{2}-\d{2}$/.test(text) ? text : "";

  return (
    <div className="min-w-0 space-y-2">
      <label className="block text-sm font-semibold">
        {label}
        {required ? " *" : ""}
        <input
          className="field mt-2"
          type="text"
          required={required}
          value={text}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Choose a date or enter text"
        />
      </label>
      <label className="block text-xs font-medium text-slate-600">
        Pick a date for {label.toLowerCase()}
        <input
          className="field mt-1"
          type="date"
          value={selectedDate}
          onChange={(event) => {
            if (event.target.value || selectedDate)
              onChange(event.target.value);
          }}
        />
      </label>
    </div>
  );
}
