import SectionHero from "../../components/common/SectionHero";
import React, { useEffect, useState } from "react";
import { Link, useMatch } from "react-router-dom";
import {
  Plus,
  Eye,
  Pencil,
  Trash2,
  RefreshCw,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { errorText } from "../../api/axiosInstance";
import useDebounce from "../../hooks/useDebounce";
import { list as listEducationLevels } from "../EducationLevels/educationLevelsApi";
import { admissionApi } from "./admissionApi";
import AddEditAdmissionCategory from "./AddEditAdmissionCategory";
import AddEditAdmission from "./AddEditAdmission";
import SingleAdmission from "./SingleAdmission";

export default function AllAdmissions() {
  const title = "Admissions";
  const api = admissionApi;
  const tab = useMatch("/admin/admissions/categories") ? "categories" : "items";
  const [categories, setCategories] = useState([]);
  const [rows, setRows] = useState([]);
  const [levels, setLevels] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [editing, setEditing] = useState(undefined);
  const [view, setView] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [filters, setFilters] = useState({});
  const search = useDebounce(query, 300);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [metadataError, setMetadataError] = useState("");
  const [openingId, setOpeningId] = useState(null);
  const [revision, setRevision] = useState(0);
  const refresh = () => setRevision((n) => n + 1);
  useEffect(() => {
    let active = true;
    setMetadataError("");
    api
      .listCategories()
      .then((result) => {
        if (active) setCategories(result);
      })
      .catch((failure) => {
        if (active) setMetadataError(errorText(failure));
      });
    if (tab === "items") {
      listEducationLevels()
        .then((result) => {
          if (active) setLevels(result.rows);
        })
        .catch((failure) => {
          if (active) setMetadataError(errorText(failure));
        });
    }
    return () => {
      active = false;
    };
  }, [api, revision, tab]);
  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    if (tab === "categories") {
      setLoading(false);
      return;
    }
    const params = {
      page,
      limit: 20,
      ...(filter ? { categoryId: filter } : {}),
      ...Object.fromEntries(
        Object.entries(filters).filter(([, value]) => value !== ""),
      ),
      ...(search.trim() ? { q: search.trim() } : {}),
    };
    Promise.resolve(api.list(params))
      .then((result) => {
        if (!active) return;
        setRows(Array.isArray(result) ? result : result.rows);
        setTotal(Array.isArray(result) ? result.length : result.total);
      })
      .catch((e) => {
        if (active) setError(errorText(e));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [api, page, filter, search, revision, tab, filters]);
  async function openEditor(row) {
    if (tab === "categories") {
      setEditing({ category: true, item: row });
      return;
    }
    if (openingId) return;
    setOpeningId(row._id);
    setError("");
    try {
      const item = await api.get(row._id);
      if (!item) throw Error("Record details are unavailable.");
      setEditing({ category: false, item });
    } catch (failure) {
      setError(errorText(failure));
    } finally {
      setOpeningId(null);
    }
  }
  async function remove(row, isCategory) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      if (isCategory) await api.deleteCategory(row._id);
      else await api.remove(row._id);
      setPendingDelete(null);
      if (!isCategory && rows.length === 1 && page > 1)
        setPage((value) => value - 1);
      setNotice("Deleted successfully");
      refresh();
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }
  const level = levels.find((entry) => entry.name === filters.level);
  const course = level?.courses?.find((entry) => entry.name === filters.course);
  const setFilterValue = (field, value) => {
    setPage(1);
    setFilters((current) => ({
      ...current,
      [field]: value,
      ...(field === "level" ? { course: "", branch: "" } : {}),
      ...(field === "course" ? { branch: "" } : {}),
    }));
  };
  const selected = tab === "categories" ? categories : loading ? [] : rows;
  return (
    <div className="space-y-6">
      <SectionHero
        section="admissions"
        title={tab === "categories" ? "Admission Categories" : title}
        description={
          tab === "categories"
            ? "Create and organize categories."
            : `Manage ${title.toLowerCase()}.`
        }
        label="ISST · Admission Management"
        actionLabel={tab === "categories" ? "Add category" : "Add admission"}
        onAction={() =>
          setEditing({
            category: tab === "categories",
            item: null,
          })
        }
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

            {tab === "categories" ? (
              <>
                {/* ===================================
              ADMISSION CATEGORIES ILLUSTRATION
          =================================== */}

                {/* Rear Folder */}
                <path
                  d="M72 45H145L165 65H282Q294 65 294 77V173Q294 185 282 185H72Q60 185 60 173V57Q60 45 72 45Z"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #A5B4FC), white 58%)"
                />

                {/* Documents Inside Folder */}
                <g transform="rotate(-8 130 100)">
                  <rect
                    x="85"
                    y="24"
                    width="100"
                    height="135"
                    rx="9"
                    fill="color-mix(in srgb, var(--hero-illustration-color, #EEF2FF), white 91%)"
                  />

                  <path
                    d="M101 43H168"
                    stroke="color-mix(in srgb, var(--hero-illustration-color, #6366F1), white 30%)"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />

                  <path
                    d="M101 60H168M101 74H158M101 88H168"
                    stroke="color-mix(in srgb, var(--hero-illustration-color, #A5B4FC), white 58%)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </g>

                {/* Second Document */}
                <g transform="rotate(9 225 95)">
                  <rect
                    x="180"
                    y="27"
                    width="98"
                    height="130"
                    rx="9"
                    fill="white"
                  />

                  <path
                    d="M195 46H263"
                    stroke="color-mix(in srgb, var(--hero-illustration-color, #6366F1), white 30%)"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />

                  <path
                    d="M195 63H263M195 77H251M195 91H263"
                    stroke="color-mix(in srgb, var(--hero-illustration-color, #C7D2FE), white 71%)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </g>

                {/* Front Folder */}
                <path
                  d="M49 100Q50 89 63 89H291Q305 89 303 103L287 190Q285 201 272 201H70Q57 201 55 188L39 108Q38 100 49 100Z"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #C7D2FE), white 71%)"
                />

                {/* Folder Highlight */}
                <path
                  d="M53 106H289"
                  stroke="color-mix(in srgb, var(--hero-illustration-color, #EEF2FF), white 91%)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Category Grid */}
                <rect
                  x="119"
                  y="119"
                  width="112"
                  height="63"
                  rx="12"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #EEF2FF), white 91%)"
                />

                {[
                  [130, 129],
                  [179, 129],
                  [130, 153],
                  [179, 153],
                ].map(([x, y]) => (
                  <g key={`${x}-${y}`}>
                    <rect
                      x={x}
                      y={y}
                      width="40"
                      height="18"
                      rx="5"
                      fill="color-mix(in srgb, var(--hero-illustration-color, #818CF8), white 45%)"
                    />

                    <path
                      d={`M${x + 9} ${y + 9}H${x + 31}`}
                      stroke="white"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </g>
                ))}

                {/* Floating Category Card */}
                <rect
                  x="10"
                  y="20"
                  width="70"
                  height="66"
                  rx="14"
                  fill="white"
                />

                {[
                  [22, 32],
                  [48, 32],
                  [22, 58],
                  [48, 58],
                ].map(([x, y]) => (
                  <rect
                    key={`${x}-${y}`}
                    x={x}
                    y={y}
                    width="19"
                    height="19"
                    rx="5"
                    fill="color-mix(in srgb, var(--hero-illustration-color, #6366F1), white 30%)"
                  />
                ))}

                {/* Floating Add Category Card */}
                <rect
                  x="264"
                  y="142"
                  width="65"
                  height="65"
                  rx="15"
                  fill="white"
                />

                <circle
                  cx="296.5"
                  cy="174.5"
                  r="22"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #E0E7FF), white 82%)"
                />

                <path
                  d="M296.5 162V187M284 174.5H309"
                  stroke="color-mix(in srgb, var(--hero-illustration-color, #6366F1), white 30%)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </>
            ) : (
              <>
                {/* ===================================
              ADMISSIONS ILLUSTRATION
          =================================== */}

                {/* Application Form Shadow */}
                <rect
                  x="91"
                  y="22"
                  width="170"
                  height="184"
                  rx="15"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #312E81), white 5%)"
                  fillOpacity="0.2"
                  transform="rotate(8 176 114)"
                />

                {/* Application Clipboard */}
                <rect
                  x="77"
                  y="23"
                  width="175"
                  height="184"
                  rx="15"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #A5B4FC), white 58%)"
                />

                {/* Application Paper */}
                <rect
                  x="87"
                  y="34"
                  width="155"
                  height="162"
                  rx="10"
                  fill="white"
                />

                {/* Clipboard Clip */}
                <rect
                  x="128"
                  y="15"
                  width="73"
                  height="26"
                  rx="8"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #6366F1), white 30%)"
                />

                <circle
                  cx="164.5"
                  cy="24"
                  r="4"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #C7D2FE), white 71%)"
                />

                {/* Student Profile */}
                <circle
                  cx="117"
                  cy="66"
                  r="17"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #E0E7FF), white 82%)"
                />

                <circle
                  cx="117"
                  cy="61"
                  r="6"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #818CF8), white 45%)"
                />

                <path
                  d="M105 77C105 63 129 63 129 77"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #818CF8), white 45%)"
                />

                {/* Student Information */}
                <path
                  d="M145 61H220"
                  stroke="color-mix(in srgb, var(--hero-illustration-color, #6366F1), white 30%)"
                  strokeWidth="6"
                  strokeLinecap="round"
                />

                <path
                  d="M145 73H204"
                  stroke="color-mix(in srgb, var(--hero-illustration-color, #A5B4FC), white 58%)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                {/* Application Form Fields */}
                {[94, 121, 148].map((y) => (
                  <g key={y}>
                    <rect
                      x="101"
                      y={y}
                      width="128"
                      height="21"
                      rx="5"
                      fill="color-mix(in srgb, var(--hero-illustration-color, #EEF2FF), white 91%)"
                    />

                    <rect
                      x="108"
                      y={y + 4}
                      width="13"
                      height="13"
                      rx="3"
                      fill="color-mix(in srgb, var(--hero-illustration-color, #C7D2FE), white 71%)"
                    />

                    <path
                      d={`M111 ${y + 10}L114 ${y + 13}L119 ${y + 7}`}
                      stroke="color-mix(in srgb, var(--hero-illustration-color, #4338CA), white 12%)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    <path
                      d={`M131 ${y + 10}H216`}
                      stroke="color-mix(in srgb, var(--hero-illustration-color, #A5B4FC), white 58%)"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </g>
                ))}

                {/* Signature Line */}
                <path
                  d="M103 183H155"
                  stroke="color-mix(in srgb, var(--hero-illustration-color, #C7D2FE), white 71%)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                <path
                  d="M165 184C174 166 182 192 191 177C199 168 208 185 222 174"
                  stroke="color-mix(in srgb, var(--hero-illustration-color, #6366F1), white 30%)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* Floating Graduation Cap Card */}
                <rect
                  x="10"
                  y="18"
                  width="83"
                  height="65"
                  rx="14"
                  fill="white"
                />

                <path
                  d="M21 42L51 27L81 42L51 57Z"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #6366F1), white 30%)"
                />

                <path
                  d="M32 48V61C42 71 60 71 70 61V48L51 57Z"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #4338CA), white 12%)"
                />

                <path
                  d="M51 42L81 46V63"
                  stroke="#FBBF24"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                <path d="M81 59L76 70H86L81 59Z" fill="#FBBF24" />

                {/* Floating Admission Approval Card */}
                <rect
                  x="245"
                  y="124"
                  width="83"
                  height="83"
                  rx="18"
                  fill="white"
                />

                <circle cx="286.5" cy="165.5" r="29" fill="#DCFCE7" />

                <circle cx="286.5" cy="165.5" r="21" fill="#22C55E" />

                <path
                  d="M275 165L283 174L299 157"
                  stroke="white"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Floating Document Card */}
                <rect
                  x="260"
                  y="14"
                  width="62"
                  height="75"
                  rx="12"
                  fill="white"
                />

                <path
                  d="M273 27H293L309 43V75H273Z"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #C7D2FE), white 71%)"
                />

                <path
                  d="M293 27V43H309"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #818CF8), white 45%)"
                />

                <path
                  d="M281 53H301M281 61H301M281 69H295"
                  stroke="color-mix(in srgb, var(--hero-illustration-color, #6366F1), white 30%)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </>
            )}

            {/* Common Decorative Sparkles */}
            <path
              d="M110 10V24M103 17H117
           M15 113V127M8 120H22
           M320 99V113M313 106H327"
              stroke="color-mix(in srgb, var(--hero-illustration-color, #C7D2FE), white 71%)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Decorative Dots */}
            <circle
              cx="216"
              cy="10"
              r="4"
              fill="color-mix(in srgb, var(--hero-illustration-color, #A5B4FC), white 58%)"
            />
            <circle
              cx="25"
              cy="180"
              r="4"
              fill="color-mix(in srgb, var(--hero-illustration-color, #C7D2FE), white 71%)"
            />
            <circle
              cx="317"
              cy="8"
              r="3"
              fill="color-mix(in srgb, var(--hero-illustration-color, #A5B4FC), white 58%)"
            />
          </svg>
        }
      />
      <div className="panel">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex gap-2 rounded-xl bg-indigo-50 p-1">
            <Link
              className={`px-4 py-2 rounded-lg text-sm font-semibold ${tab === "items" ? "bg-white shadow text-indigo-700" : "text-slate-600"}`}
              aria-current={tab === "items" ? "page" : undefined}
              to="/admin/admissions"
            >
              {title}
            </Link>
            <Link
              className={`px-4 py-2 rounded-lg text-sm font-semibold ${tab === "categories" ? "bg-white shadow text-indigo-700" : "text-slate-600"}`}
              aria-current={tab === "categories" ? "page" : undefined}
              to="/admin/admissions/categories"
            >
              Categories
            </Link>
          </div>
          <button className="btn-secondary" onClick={refresh}>
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>
        {tab === "items" && (
          <div className="flex flex-wrap gap-3 mb-5">
            <div className="relative flex-1 min-w-[180px] max-w-md">
              <Search
                size={18}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-indigo-500"
              />
              <input
                className="field !pl-11"
                type="search"
                aria-label="Search records"
                placeholder={`Search ${title.toLowerCase()}...`}
                value={query}
                onChange={(e) => {
                  setPage(1);
                  setQuery(e.target.value);
                }}
              />
            </div>
            <select
              className="field max-w-56"
              aria-label="Category filter"
              value={filter}
              onChange={(e) => {
                setPage(1);
                setFilter(e.target.value);
              }}
            >
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c._id || c.scholarshipType} value={c._id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
        )}
        {tab === "items" && (
          <details className="mb-5 rounded-xl border border-indigo-100 bg-indigo-50/50 p-3">
            <summary className="cursor-pointer text-sm font-semibold">
              More filters
            </summary>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <label className="text-sm font-semibold">
                Education level
                <select
                  className="field mt-1"
                  value={filters.level || ""}
                  onChange={(event) =>
                    setFilterValue("level", event.target.value)
                  }
                >
                  <option value="">Any level</option>
                  {levels.map((entry) => (
                    <option key={entry._id} value={entry.name}>
                      {entry.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-semibold">
                Course
                <select
                  className="field mt-1"
                  value={filters.course || ""}
                  disabled={!level}
                  onChange={(event) =>
                    setFilterValue("course", event.target.value)
                  }
                >
                  <option value="">Any course</option>
                  {level?.courses?.map((entry) => (
                    <option key={entry.name}>{entry.name}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-semibold">
                Branch
                <select
                  className="field mt-1"
                  value={filters.branch || ""}
                  disabled={!course}
                  onChange={(event) =>
                    setFilterValue("branch", event.target.value)
                  }
                >
                  <option value="">Any branch</option>
                  {course?.branches?.map((entry) => (
                    <option key={entry.name}>{entry.name}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-semibold">
                Admission status
                <select
                  className="field mt-1"
                  value={filters.status || ""}
                  onChange={(event) =>
                    setFilterValue("status", event.target.value)
                  }
                >
                  <option value="">Any</option>
                  <option value="Open">Open</option>
                  <option value="Closing soon">Closing soon</option>
                  <option value="Closed">Closed</option>
                </select>
              </label>
            </div>
          </details>
        )}
        {metadataError && (
          <p
            role="alert"
            className="mb-4 rounded-xl bg-red-50 p-3 text-red-700"
          >
            {metadataError}
          </p>
        )}
        {openingId && (
          <p role="status" className="mb-4 text-sm text-indigo-700">
            Loading record for editing…
          </p>
        )}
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
                {(tab === "categories"
                  ? ["Category", "Description"]
                  : ["Name", "Category / Tag", "Description"]
                ).map((c) => (
                  <th scope="col" role="columnheader" key={c}>
                    {c}
                  </th>
                ))}
                <th scope="col" role="columnheader">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {selected.map((row, index) => (
                <tr role="row" key={row._id || row.scholarshipType}>
                  <td
                    role="cell"
                    data-label="S.No."
                    className="record-table-number"
                  >
                    <span>
                      {(tab === "categories" ? 0 : (page - 1) * 20) + index + 1}
                    </span>
                  </td>
                  <td
                    role="cell"
                    data-label={tab === "categories" ? "Category" : "Name"}
                    className="record-table-primary"
                  >
                    {row.collegeName || row.title}
                    {row.status && (
                      <span
                        className={`ml-2 rounded-full px-2 py-1 text-xs ${row.status === "Open" ? "bg-emerald-50 text-emerald-700" : row.status === "Closing soon" ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-600"}`}
                      >
                        {row.status}
                      </span>
                    )}
                  </td>
                  <td
                    role="cell"
                    data-label={
                      tab === "categories" ? "Description" : "Category / Tag"
                    }
                  >
                    {tab === "categories"
                      ? row.description
                      : categories.find((c) => c._id === row.categoryId)
                          ?.title || row.tag}
                  </td>
                  {tab !== "categories" && (
                    <td
                      role="cell"
                      data-label="Description"
                      className="record-table-description"
                    >
                      <p className="record-table-summary">
                        {row.description || "—"}
                      </p>
                    </td>
                  )}
                  <td
                    role="cell"
                    data-label="Actions"
                    className="record-table-actions"
                  >
                    <div className="flex flex-wrap justify-start gap-2 sm:justify-end">
                      {tab === "items" && (
                        <button
                          aria-label="View details"
                          title="View details"
                          className="p-2 rounded-lg text-indigo-600 bg-indigo-50 hover:bg-indigo-100"
                          onClick={() => setView(row)}
                        >
                          <Eye size={17} />
                        </button>
                      )}
                      <button
                        aria-label="Edit"
                        title="Edit"
                        className="p-2 rounded-lg text-amber-600 bg-amber-50 hover:bg-amber-100"
                        disabled={Boolean(openingId)}
                        onClick={() => openEditor(row)}
                      >
                        <Pencil size={17} />
                      </button>
                      <button
                        aria-label="Delete"
                        title="Delete"
                        disabled={busy}
                        className="p-2 rounded-lg text-red-600 bg-red-50 hover:bg-red-100"
                        onClick={() => {
                          setError("");
                          setPendingDelete({
                            row,
                            category: tab === "categories",
                          });
                        }}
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
        {!loading && !selected.length && (
          <p className="py-12 text-center text-slate-500">No records found.</p>
        )}
        {loading && tab === "items" && (
          <p className="py-12 text-center text-slate-500">Loading...</p>
        )}
        {tab === "items" && (
          <div className="flex justify-between items-center mt-5 text-sm">
            <span className="text-slate-500">
              Page {page} · {total} total
            </span>
            <div className="flex gap-2">
              <button
                className="btn-secondary"
                aria-label="Previous page"
                disabled={page <= 1 || loading}
                onClick={() => setPage((p) => p - 1)}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                className="btn-secondary"
                aria-label="Next page"
                disabled={page * 20 >= total || loading}
                onClick={() => setPage((p) => p + 1)}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
      {editing &&
        (editing.category ? (
          <AddEditAdmissionCategory
            item={editing.item}
            onClose={() => setEditing(undefined)}
            onSaved={() => {
              setEditing(undefined);
              setNotice("Category saved successfully");
              refresh();
            }}
          />
        ) : (
          <AddEditAdmission
            categories={categories}
            levels={levels}
            item={editing.item}
            onClose={() => setEditing(undefined)}
            onSaved={() => {
              setEditing(undefined);
              setNotice("Saved successfully");
              refresh();
            }}
          />
        ))}
      {view && (
        <SingleAdmission
          item={view}
          onClose={() => setView(null)}
          onEdit={(item) => {
            setView(null);
            setEditing({ category: false, item });
          }}
        />
      )}
      {pendingDelete && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4">
          <section
            role="alertdialog"
            aria-modal="true"
            aria-label="Confirm deletion"
            className="panel w-full max-w-md"
          >
            <h2 className="text-lg font-bold">
              Delete {pendingDelete.row.collegeName || pendingDelete.row.title}?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              This action is permanent.
            </p>
            {error && (
              <p role="alert" className="mt-3 text-red-700">
                {error}
              </p>
            )}
            <div className="mt-5 flex flex-wrap justify-end gap-2">
              <button
                className="btn-secondary"
                disabled={busy}
                onClick={() => setPendingDelete(null)}
              >
                Cancel
              </button>
              <button
                className="btn-primary"
                disabled={busy}
                onClick={() =>
                  remove(pendingDelete.row, pendingDelete.category)
                }
              >
                {busy ? "Deleting…" : "Delete"}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
