import SectionHero from "../../components/common/SectionHero";
import React, { useCallback, useEffect, useState } from "react";
import {
  Plus,
  RefreshCw,
  Eye,
  Pencil,
  Trash2,
  Search,
  ExternalLink,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { list, remove as deleteRecord } from "./courseSelectionApi";
import { errorText } from "../../api/axiosInstance";
import SingleCourseSelection from "./SingleCourseSelection";
import AddEditCourseSelection from "./AddEditCourseSelection";

const isImageUrl = (value, key = "") =>
  typeof value === "string" &&
  /^https?:\/\//i.test(value) &&
  (/image|logo|thumbnail|photo|poster|avatar|banner/i.test(key) ||
    /\.(png|jpe?g|webp|gif|avif|svg)(?:[?#]|$)/i.test(value) ||
    /res\.cloudinary\.com\/.+\/image\/upload\//i.test(value));
const getRecordImage = (item = {}) =>
  [
    "imageUrl",
    "image",
    "bannerImage",
    "thumbnailUrl",
    "thumbnail",
    "coverImage",
    "logo",
    "photoUrl",
  ]
    .map((key) => (isImageUrl(item[key], key) ? item[key] : null))
    .find(Boolean) || null;
function ImagePreview({ src, alt = "Uploaded image", compact = false }) {
  const [failed, setFailed] = useState(false);
  if (!src)
    return (
      <div
        className={`flex items-center justify-center rounded-xl border border-dashed border-indigo-200 bg-indigo-50 text-indigo-300 ${compact ? "h-12 w-14" : "h-40 w-full"}`}
      >
        <ImageIcon size={compact ? 18 : 34} />
      </div>
    );
  return (
    <div
      className={`group relative overflow-hidden rounded-xl border border-indigo-100 bg-slate-50 ${compact ? "h-14 w-16 shrink-0" : "w-full max-w-lg"}`}
    >
      {failed ? (
        <div className="flex h-20 items-center justify-center text-xs text-slate-500">
          Preview unavailable
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`block w-full object-cover ${compact ? "h-full" : "max-h-72 min-h-28"}`}
        />
      )}
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open full image"
        className="absolute bottom-1 right-1 rounded-lg bg-white/90 p-1.5 text-indigo-700 opacity-90 shadow-sm transition hover:bg-white sm:opacity-0 sm:group-hover:opacity-100"
      >
        <ExternalLink size={compact ? 12 : 16} />
      </a>
    </div>
  );
}

export default function AllCourseSelections() {
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [edit, setEdit] = useState(null);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [viewItem, setViewItem] = useState(null);
  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await list(page);
      setRows(result.rows);
      setTotal(result.total);
    } catch (e) {
      setError(errorText(e));
    } finally {
      setLoading(false);
    }
  }, [page]);
  useEffect(() => {
    load();
  }, [load]);
  const filtered = rows.filter((r) =>
    JSON.stringify([r.title, r.name, r.description, r.city, r.state])
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  const [pendingDelete, setPendingDelete] = useState(null);
  async function remove(item) {
    setBusyId(item._id);
    try {
      await deleteRecord(item._id);
      setPendingDelete(null);
      setNotice("Deleted successfully");
      await load();
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusyId(null);
    }
  }
  return (
    <>
      <SectionHero
        section="course-selection"
        title="Course Selection"
        description="Manage and organize course selection"
        label="ISST · Course Management"
        actionLabel="Add new"
        onAction={() => {
          setEdit(null);
          setShow(true);
        }}
        actionIcon={<Plus size={18} />}
        illustration={
          <svg
            viewBox="0 0 340 220"
            className="h-auto max-h-[190px] w-full"
            fill="none"
            aria-hidden="true"
          >
            {/* Background Rings */}
            <circle
              cx="175"
              cy="110"
              r="103"
              stroke="white"
              strokeOpacity="0.15"
            />

            <circle cx="175" cy="110" r="85" fill="white" fillOpacity="0.06" />

            {/* Floating Course Selection Card */}
            <g transform="rotate(8 260 90)">
              <rect
                x="208"
                y="18"
                width="112"
                height="150"
                rx="12"
                fill="#FFFFFF"
              />

              {/* Card Heading */}
              <rect
                x="223"
                y="31"
                width="80"
                height="7"
                rx="3.5"
                fill="color-mix(in srgb, var(--hero-illustration-color, #6366F1), white 30%)"
              />

              <rect
                x="223"
                y="44"
                width="50"
                height="4"
                rx="2"
                fill="color-mix(in srgb, var(--hero-illustration-color, #A5B4FC), white 58%)"
              />

              {/* Course Selection Rows */}
              {[60, 85, 110, 135].map((y) => (
                <g key={y}>
                  <rect
                    x="221"
                    y={y}
                    width="86"
                    height="20"
                    rx="5"
                    fill="color-mix(in srgb, var(--hero-illustration-color, #EEF2FF), white 91%)"
                  />

                  <rect
                    x="226"
                    y={y + 3}
                    width="14"
                    height="14"
                    rx="4"
                    fill="color-mix(in srgb, var(--hero-illustration-color, #C7D2FE), white 71%)"
                  />

                  <path
                    d={`M229 ${y + 10}L232 ${y + 13}L237 ${y + 6}`}
                    stroke="color-mix(in srgb, var(--hero-illustration-color, #4338CA), white 12%)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <path
                    d={`M248 ${y + 8}H297`}
                    stroke="color-mix(in srgb, var(--hero-illustration-color, #818CF8), white 45%)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  <path
                    d={`M248 ${y + 14}H282`}
                    stroke="color-mix(in srgb, var(--hero-illustration-color, #C7D2FE), white 71%)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </g>
              ))}
            </g>

            {/* Open Book Cover */}
            <path
              d="M25 90C65 74 110 77 160 101C210 77 255 74 295 90V196C245 178 205 183 160 210C115 183 75 178 25 196V90Z"
              fill="color-mix(in srgb, var(--hero-illustration-color, #818CF8), white 45%)"
            />

            {/* Left Book Page */}
            <path
              d="M34 78C78 65 119 70 160 94V200C119 176 78 171 34 185V78Z"
              fill="#FFFFFF"
            />

            {/* Right Book Page */}
            <path
              d="M160 94C201 70 242 65 286 78V185C242 171 201 176 160 200V94Z"
              fill="color-mix(in srgb, var(--hero-illustration-color, #EEF2FF), white 91%)"
            />

            {/* Book Center Line */}
            <path
              d="M160 94V200"
              stroke="color-mix(in srgb, var(--hero-illustration-color, #A5B4FC), white 58%)"
              strokeWidth="2"
            />

            {/* Left Page Heading */}
            <path
              d="M49 97C80 88 113 92 145 108"
              stroke="color-mix(in srgb, var(--hero-illustration-color, #6366F1), white 30%)"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* Left Page Content */}
            <path
              d="M49 116C80 107 113 111 145 127
           M49 131C80 122 113 126 145 142
           M49 146C80 137 113 141 145 157
           M49 161C80 152 113 156 133 168"
              stroke="color-mix(in srgb, var(--hero-illustration-color, #A5B4FC), white 58%)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Right Page Heading */}
            <path
              d="M175 108C207 92 240 88 271 97"
              stroke="color-mix(in srgb, var(--hero-illustration-color, #6366F1), white 30%)"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* Right Page Content */}
            <path
              d="M175 127C207 111 240 107 271 116
           M175 142C207 126 240 122 271 131
           M175 157C207 141 240 137 271 146
           M175 172C207 156 240 152 260 158"
              stroke="color-mix(in srgb, var(--hero-illustration-color, #A5B4FC), white 58%)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Book Bookmark */}
            <path
              d="M249 73L264 72V117L256.5 110L249 119V73Z"
              fill="color-mix(in srgb, var(--hero-illustration-color, #6366F1), white 30%)"
            />

            {/* Floating Graduation Cap Card */}
            <rect x="16" y="14" width="86" height="68" rx="14" fill="#FFFFFF" />

            {/* Graduation Cap */}
            <path
              d="M28 39L59 23L90 39L59 55L28 39Z"
              fill="color-mix(in srgb, var(--hero-illustration-color, #6366F1), white 30%)"
            />

            <path
              d="M39 45V59C49 68 69 68 79 59V45L59 55Z"
              fill="color-mix(in srgb, var(--hero-illustration-color, #4338CA), white 12%)"
            />

            {/* Graduation Tassel */}
            <path
              d="M59 39L90 42V60"
              stroke="#FBBF24"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            <path d="M90 56L85 67H95L90 56Z" fill="#FBBF24" />

            {/* Floating Selection Confirmation */}
            <rect
              x="273"
              y="151"
              width="55"
              height="55"
              rx="14"
              fill="#FFFFFF"
            />

            <circle
              cx="300.5"
              cy="178.5"
              r="18"
              fill="color-mix(in srgb, var(--hero-illustration-color, #E0E7FF), white 82%)"
            />

            <path
              d="M291 178L298 185L311 171"
              stroke="color-mix(in srgb, var(--hero-illustration-color, #4338CA), white 12%)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Decorative Sparkles */}
            <path
              d="M130 15V31M122 23H138
           M15 120V134M8 127H22
           M324 94V108M317 101H331"
              stroke="color-mix(in srgb, var(--hero-illustration-color, #C7D2FE), white 71%)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Decorative Dots */}
            <circle
              cx="174"
              cy="20"
              r="4"
              fill="color-mix(in srgb, var(--hero-illustration-color, #A5B4FC), white 58%)"
            />
            <circle
              cx="15"
              cy="181"
              r="3"
              fill="color-mix(in srgb, var(--hero-illustration-color, #C7D2FE), white 71%)"
            />
            <circle
              cx="190"
              cy="48"
              r="4"
              fill="color-mix(in srgb, var(--hero-illustration-color, #A5B4FC), white 58%)"
            />
          </svg>
        }
      />
      <div className="panel">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
          <div className="relative w-full sm:w-80 max-w-full">
            <Search
              aria-hidden="true"
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-indigo-500 z-10"
            />
            <input
              type="search"
              aria-label="Search current page"
              placeholder="Search current page"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="block h-12 w-full min-w-0 rounded-xl border border-indigo-200 bg-white !pl-12 pr-4 text-sm text-slate-800 placeholder:text-slate-400 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            />
          </div>
          <button className="btn-secondary" onClick={load}>
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>
        {error && (
          <p
            role="alert"
            className="bg-red-50 text-red-700 p-3 rounded-xl mb-4"
          >
            {error}
          </p>
        )}
        {notice && (
          <p className="bg-indigo-50 text-indigo-800 p-3 rounded-xl mb-4">
            {notice}
          </p>
        )}
        <div className="record-table-frame">
          <table className="record-table" role="table">
            <thead role="rowgroup">
              <tr role="row">
                <th
                  scope="col"
                  role="columnheader"
                  className="record-table-number"
                >
                  S.No.
                </th>
                {["Record", "Description", "Created", "Actions"].map((x) => (
                  <th scope="col" role="columnheader" key={x}>
                    {x}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup">
              {(loading ? [] : filtered).map((item, index) => (
                <tr role="row" key={item._id}>
                  <td
                    role="cell"
                    data-label="S.No."
                    className="record-table-number"
                  >
                    <span>{(page - 1) * 20 + index + 1}</span>
                  </td>
                  <td
                    role="cell"
                    data-label="Record"
                    className="record-table-primary"
                  >
                    <div className="flex items-center gap-3">
                      {getRecordImage(item) && (
                        <ImagePreview
                          src={getRecordImage(item)}
                          alt={item.title || item.name || "Image"}
                          compact
                        />
                      )}
                      <div className="min-w-0">
                        <div className="break-words font-bold text-slate-800">
                          {item.title || item.name || "Untitled"}
                        </div>
                        {item.tag && (
                          <span className="mt-1 inline-block rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700">
                            {item.tag}
                          </span>
                        )}
                        {typeof item.isActive === "boolean" && (
                          <span
                            className={`mt-1 inline-block rounded-full border px-2 py-0.5 text-xs font-semibold ${item.isActive ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-slate-200 bg-slate-50 text-slate-500"}`}
                          >
                            {item.isActive ? "Active" : "Inactive"}
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td
                    role="cell"
                    data-label="Description"
                    className="record-table-description"
                  >
                    <p className="record-table-summary">
                      {item.description ||
                        item.city ||
                        `${item.courses?.length || 0} courses`}
                    </p>
                  </td>
                  <td
                    role="cell"
                    data-label="Created"
                    className="record-table-date"
                  >
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleDateString()
                      : "—"}
                  </td>
                  <td
                    role="cell"
                    data-label="Actions"
                    className="record-table-actions"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        title="View details"
                        aria-label="View details"
                        className="rounded-xl border border-indigo-200 bg-indigo-50 p-2.5 text-indigo-700 transition hover:bg-indigo-100 focus-visible:ring-2 focus-visible:ring-indigo-500"
                        onClick={() => setViewItem(item)}
                      >
                        <Eye size={17} />
                      </button>
                      <button
                        type="button"
                        title="Edit"
                        aria-label="Edit"
                        className="rounded-xl border border-indigo-200 bg-indigo-50 p-2.5 text-indigo-700 transition hover:bg-indigo-100 focus-visible:ring-2 focus-visible:ring-indigo-500"
                        onClick={() => {
                          setEdit(item);
                          setShow(true);
                        }}
                      >
                        <Pencil size={17} />
                      </button>
                      <button
                        type="button"
                        title="Delete"
                        aria-label="Delete"
                        disabled={busyId === item._id}
                        className="rounded-xl border border-rose-200 bg-rose-50 p-2.5 text-rose-600 transition hover:bg-rose-100 disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-rose-500"
                        onClick={() => setPendingDelete(item)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!loading && !filtered.length && (
          <p className="text-center text-slate-400 py-12">No records found</p>
        )}
        {loading && (
          <p className="text-center text-slate-400 py-12">Loading records...</p>
        )}
        {
          <div className="flex items-center justify-between mt-5 text-sm">
            <span className="text-slate-500">
              Page {page} · {total} total
            </span>
            <div className="flex gap-2">
              <button
                className="btn-secondary"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                className="btn-secondary"
                disabled={page * 20 >= total}
                onClick={() => setPage((p) => p + 1)}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        }
      </div>
      {viewItem && (
        <SingleCourseSelection
          item={viewItem}
          onClose={() => setViewItem(null)}
          onEdit={(record) => {
            setViewItem(null);
            setEdit(record);
            setShow(true);
          }}
        />
      )}
      {show && (
        <AddEditCourseSelection
          key={edit ? edit._id : "new"}
          item={edit}
          onClose={() => setShow(false)}
          onSaved={() => {
            setShow(false);
            setNotice("Saved successfully");
            load();
          }}
        />
      )}
      {pendingDelete && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4">
          <section
            role="alertdialog"
            aria-modal="true"
            aria-label="Confirm deletion"
            className="panel w-full max-w-md"
          >
            <h2 className="text-lg font-bold">
              Delete {pendingDelete.title || pendingDelete.name}?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              This action is permanent.
            </p>
            {error && (
              <p role="alert" className="mt-3 text-red-700">
                {error}
              </p>
            )}
            <div className="mt-5 flex justify-end gap-2">
              <button
                className="btn-secondary"
                disabled={Boolean(busyId)}
                onClick={() => setPendingDelete(null)}
              >
                Cancel
              </button>
              <button
                className="btn-primary"
                disabled={Boolean(busyId)}
                onClick={() => remove(pendingDelete)}
              >
                {busyId ? "Deleting…" : "Delete"}
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
