import React from "react";
import { Plus, Trash2 } from "lucide-react";

export default function RequiredDocumentsField({ documents = [], onChange }) {
  return (
    <fieldset className="min-w-0 space-y-3 rounded-xl border border-indigo-100 p-3">
      <legend className="px-1 text-sm font-semibold">Required documents</legend>
      <p className="text-xs text-slate-600">
        Enter document names or select example files to add their names to the
        checklist. Only the names are saved.
      </p>
      <label className="block text-sm font-semibold">
        Select files to add names
        <input
          className="field mt-1 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-100 file:px-3 file:py-1.5 file:text-indigo-800"
          type="file"
          multiple
          onChange={(event) => {
            const names = Array.from(event.target.files, (file) => file.name);
            const existingNames = new Set(documents.map((name) => name.trim()));
            const additions = [...new Set(names)].filter(
              (name) => !existingNames.has(name),
            );
            if (additions.length) onChange([...documents, ...additions]);
            event.target.value = "";
          }}
        />
      </label>
      {documents.map((value, index) => (
        <div key={index} className="flex gap-2">
          <input
            className="field min-w-0"
            aria-label={`Document ${index + 1}`}
            required
            value={value}
            onChange={(event) =>
              onChange(
                documents.map((entry, i) =>
                  i === index ? event.target.value : entry,
                ),
              )
            }
          />
          <button
            type="button"
            className="btn-secondary shrink-0"
            aria-label="Remove document"
            onClick={() => onChange(documents.filter((_, i) => i !== index))}
          >
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      ))}
      <button
        type="button"
        className="btn-secondary"
        onClick={() => onChange([...documents, ""])}
      >
        <Plus size={16} aria-hidden="true" /> Add document
      </button>
    </fieldset>
  );
}
