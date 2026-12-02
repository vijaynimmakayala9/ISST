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
import { educationLoanApi } from "./educationLoanApi";
import AddEditLoanCategory from "./AddEditLoanCategory";
import AddEditEducationLoan from "./AddEditEducationLoan";
import SingleEducationLoan from "./SingleEducationLoan";

export default function AllEducationLoans() {
  const title = "Education Loans";
  const api = educationLoanApi;
  const tab = useMatch("/admin/education-loans/categories")
    ? "categories"
    : "items";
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
        section="education-loans"
        title={tab === "categories" ? "Loan Categories" : title}
        description={
          tab === "categories"
            ? "Create and organize categories."
            : `Manage ${title.toLowerCase()}.`
        }
        label="ISST · Education Loan Management"
        actionLabel={
          tab === "categories" ? "Add category" : "Add education loan"
        }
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
                {/* =====================================
              LOAN CATEGORIES ILLUSTRATION
          ===================================== */}

                {/* Rear Folder */}
                <path
                  d="M72 45H145L165 65H282Q294 65 294 77V173Q294 185 282 185H72Q60 185 60 173V57Q60 45 72 45Z"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #A5B4FC), white 58%)"
                />

                {/* First Financial Document */}
                <g transform="rotate(-9 130 100)">
                  <rect
                    x="80"
                    y="24"
                    width="105"
                    height="140"
                    rx="10"
                    fill="color-mix(in srgb, var(--hero-illustration-color, #EEF2FF), white 91%)"
                  />

                  {/* Document Rupee Symbol */}
                  <circle
                    cx="132"
                    cy="53"
                    r="17"
                    fill="color-mix(in srgb, var(--hero-illustration-color, #C7D2FE), white 71%)"
                  />

                  <path
                    d="M123 44H142M123 50H142M123 44H129C143 44 143 58 123 58L139 69"
                    stroke="color-mix(in srgb, var(--hero-illustration-color, #4338CA), white 12%)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Document Lines */}
                  <path
                    d="M96 83H169M96 96H169M96 109H155"
                    stroke="color-mix(in srgb, var(--hero-illustration-color, #A5B4FC), white 58%)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </g>

                {/* Second Financial Document */}
                <g transform="rotate(9 225 95)">
                  <rect
                    x="180"
                    y="27"
                    width="98"
                    height="135"
                    rx="10"
                    fill="white"
                  />

                  <path
                    d="M195 46H263"
                    stroke="color-mix(in srgb, var(--hero-illustration-color, #6366F1), white 30%)"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />

                  <path
                    d="M195 61H263M195 74H251"
                    stroke="color-mix(in srgb, var(--hero-illustration-color, #A5B4FC), white 58%)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  {/* Financial Bar Chart */}
                  <rect
                    x="196"
                    y="105"
                    width="15"
                    height="32"
                    rx="4"
                    fill="color-mix(in srgb, var(--hero-illustration-color, #A5B4FC), white 58%)"
                  />

                  <rect
                    x="218"
                    y="94"
                    width="15"
                    height="43"
                    rx="4"
                    fill="color-mix(in srgb, var(--hero-illustration-color, #818CF8), white 45%)"
                  />

                  <rect
                    x="240"
                    y="83"
                    width="15"
                    height="54"
                    rx="4"
                    fill="color-mix(in srgb, var(--hero-illustration-color, #6366F1), white 30%)"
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

                {/* Category Grid Container */}
                <rect
                  x="109"
                  y="117"
                  width="125"
                  height="66"
                  rx="12"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #EEF2FF), white 91%)"
                />

                {/* Category Cards */}
                {[
                  [120, 127],
                  [177, 127],
                  [120, 153],
                  [177, 153],
                ].map(([x, y]) => (
                  <g key={`${x}-${y}`}>
                    <rect
                      x={x}
                      y={y}
                      width="46"
                      height="20"
                      rx="5"
                      fill="color-mix(in srgb, var(--hero-illustration-color, #818CF8), white 45%)"
                    />

                    <path
                      d={`M${x + 10} ${y + 10}H${x + 36}`}
                      stroke="white"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </g>
                ))}

                {/* Floating Category Icon */}
                <rect
                  x="10"
                  y="17"
                  width="70"
                  height="66"
                  rx="14"
                  fill="white"
                />

                {[
                  [22, 29],
                  [48, 29],
                  [22, 55],
                  [48, 55],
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

                {/* Floating Rupee Coin */}
                <circle
                  cx="290"
                  cy="166"
                  r="35"
                  fill="#FBBF24"
                  stroke="#FDE68A"
                  strokeWidth="5"
                />

                <circle
                  cx="290"
                  cy="166"
                  r="25"
                  stroke="#F59E0B"
                  strokeWidth="2"
                />

                <path
                  d="M277 151H304
               M277 159H304
               M277 151H287
               C306 151 306 174 277 174
               L300 187"
                  stroke="#92400E"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </>
            ) : (
              <>
                {/* =====================================
              EDUCATION LOANS ILLUSTRATION
          ===================================== */}

                {/* Financial Loan Document */}
                <g transform="rotate(10 265 100)">
                  <rect
                    x="218"
                    y="25"
                    width="102"
                    height="150"
                    rx="11"
                    fill="#FFFFFF"
                  />

                  <rect
                    x="230"
                    y="38"
                    width="78"
                    height="8"
                    rx="4"
                    fill="color-mix(in srgb, var(--hero-illustration-color, #6366F1), white 30%)"
                  />

                  {/* Loan Document Fields */}
                  {[60, 80, 100, 120].map((y) => (
                    <g key={y}>
                      <rect
                        x="230"
                        y={y}
                        width="13"
                        height="13"
                        rx="3"
                        fill="color-mix(in srgb, var(--hero-illustration-color, #E0E7FF), white 82%)"
                      />

                      <path
                        d={`M248 ${y + 6}H307`}
                        stroke="color-mix(in srgb, var(--hero-illustration-color, #A5B4FC), white 58%)"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </g>
                  ))}

                  {/* Loan Approval Mark */}
                  <circle cx="270" cy="148" r="15" fill="#DCFCE7" />

                  <path
                    d="M263 148L268 153L278 142"
                    stroke="#16A34A"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Bank Building Shadow */}
                <ellipse
                  cx="145"
                  cy="202"
                  rx="126"
                  ry="10"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #312E81), white 5%)"
                  fillOpacity="0.2"
                />

                {/* Bank Building Roof */}
                <path d="M25 78L145 15L265 78H25Z" fill="#FFFFFF" />

                {/* Inner Roof */}
                <path
                  d="M55 67L145 29L235 67H55Z"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #C7D2FE), white 71%)"
                />

                {/* Bank Rupee Emblem */}
                <circle
                  cx="145"
                  cy="53"
                  r="19"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #6366F1), white 30%)"
                />

                <path
                  d="M135 42H155
               M135 48H155
               M135 42H141
               C156 42 156 57 135 57
               L153 68"
                  stroke="white"
                  strokeWidth="2.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Bank Roof Border */}
                <rect
                  x="35"
                  y="78"
                  width="220"
                  height="12"
                  rx="3"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #A5B4FC), white 58%)"
                />

                {/* Bank Main Structure */}
                <rect
                  x="48"
                  y="90"
                  width="194"
                  height="84"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #818CF8), white 45%)"
                />

                {/* Bank Pillars */}
                {[58, 105, 152, 199].map((x) => (
                  <g key={x}>
                    <rect
                      x={x - 4}
                      y="90"
                      width="32"
                      height="8"
                      rx="2"
                      fill="color-mix(in srgb, var(--hero-illustration-color, #C7D2FE), white 71%)"
                    />

                    <rect
                      x={x}
                      y="98"
                      width="24"
                      height="68"
                      rx="3"
                      fill="color-mix(in srgb, var(--hero-illustration-color, #EEF2FF), white 91%)"
                    />

                    <path
                      d={`M${x + 7} 104V160`}
                      stroke="color-mix(in srgb, var(--hero-illustration-color, #C7D2FE), white 71%)"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />

                    <rect
                      x={x - 4}
                      y="166"
                      width="32"
                      height="8"
                      rx="2"
                      fill="color-mix(in srgb, var(--hero-illustration-color, #C7D2FE), white 71%)"
                    />
                  </g>
                ))}

                {/* Bank Staircase */}
                <rect
                  x="35"
                  y="174"
                  width="220"
                  height="9"
                  rx="3"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #C7D2FE), white 71%)"
                />

                <rect
                  x="25"
                  y="183"
                  width="240"
                  height="9"
                  rx="3"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #EEF2FF), white 91%)"
                />

                <rect
                  x="15"
                  y="192"
                  width="260"
                  height="8"
                  rx="3"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #A5B4FC), white 58%)"
                />

                {/* Floating Graduation Cap Card */}
                <rect
                  x="10"
                  y="10"
                  width="78"
                  height="62"
                  rx="14"
                  fill="white"
                />

                {/* Graduation Cap */}
                <path
                  d="M19 32L49 17L79 32L49 47Z"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #6366F1), white 30%)"
                />

                <path
                  d="M30 38V51
               C40 61 58 61 68 51
               V38L49 47Z"
                  fill="color-mix(in srgb, var(--hero-illustration-color, #4338CA), white 12%)"
                />

                {/* Graduation Tassel */}
                <path
                  d="M49 32L79 36V53"
                  stroke="#FBBF24"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                <path d="M79 49L74 61H84L79 49Z" fill="#FBBF24" />

                {/* Rear Coin */}
                <circle
                  cx="260"
                  cy="176"
                  r="28"
                  fill="#F59E0B"
                  stroke="#FDE68A"
                  strokeWidth="4"
                />

                {/* Main Rupee Coin */}
                <circle
                  cx="290"
                  cy="163"
                  r="37"
                  fill="#FBBF24"
                  stroke="#FDE68A"
                  strokeWidth="5"
                />

                <circle
                  cx="290"
                  cy="163"
                  r="27"
                  stroke="#F59E0B"
                  strokeWidth="2"
                />

                {/* Rupee Symbol Using SVG Paths */}
                <path
                  d="M276 147H304
               M276 155H304
               M276 147H286
               C306 147 306 170 276 170
               L300 184"
                  stroke="#92400E"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Floating Approved Loan Card */}
                <rect
                  x="269"
                  y="9"
                  width="59"
                  height="55"
                  rx="13"
                  fill="white"
                />

                <circle cx="298.5" cy="36.5" r="19" fill="#DCFCE7" />

                <path
                  d="M289 36L296 43L309 29"
                  stroke="#16A34A"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </>
            )}

            {/* Common Decorative Sparkles */}
            <path
              d="M108 12V26M101 19H115
           M15 110V124M8 117H22
           M320 94V108M313 101H327"
              stroke="color-mix(in srgb, var(--hero-illustration-color, #C7D2FE), white 71%)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Decorative Dots */}
            <circle
              cx="215"
              cy="13"
              r="4"
              fill="color-mix(in srgb, var(--hero-illustration-color, #A5B4FC), white 58%)"
            />
            <circle
              cx="20"
              cy="151"
              r="3"
              fill="color-mix(in srgb, var(--hero-illustration-color, #C7D2FE), white 71%)"
            />
            <circle
              cx="329"
              cy="120"
              r="4"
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
              to="/admin/education-loans"
            >
              {title}
            </Link>
            <Link
              className={`px-4 py-2 rounded-lg text-sm font-semibold ${tab === "categories" ? "bg-white shadow text-indigo-700" : "text-slate-600"}`}
              aria-current={tab === "categories" ? "page" : undefined}
              to="/admin/education-loans/categories"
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
                Application type
                <select
                  className="field mt-1"
                  value={filters.applyType || ""}
                  onChange={(event) =>
                    setFilterValue("applyType", event.target.value)
                  }
                >
                  <option value="">Any</option>
                  <option value="direct">Direct application</option>
                  <option value="form">In-app form</option>
                </select>
              </label>
              <label className="text-sm font-semibold">
                Collateral
                <select
                  className="field mt-1"
                  value={filters.collateralRequired || ""}
                  onChange={(event) =>
                    setFilterValue("collateralRequired", event.target.value)
                  }
                >
                  <option value="">Any</option>
                  <option value="true">Required</option>
                  <option value="false">Not required</option>
                </select>
              </label>
              <label className="text-sm font-semibold">
                Maximum starting interest (%)
                <input
                  className="field mt-1"
                  type="number"
                  min="0"
                  step="any"
                  value={filters.maxInterest || ""}
                  onChange={(event) =>
                    setFilterValue("maxInterest", event.target.value)
                  }
                />
              </label>
              <label className="text-sm font-semibold">
                Minimum loan amount (₹)
                <input
                  className="field mt-1"
                  type="number"
                  min="0"
                  step="any"
                  value={filters.minAmount || ""}
                  onChange={(event) =>
                    setFilterValue("minAmount", event.target.value)
                  }
                />
              </label>
              <label className="text-sm font-semibold">
                Sort by
                <select
                  className="field mt-1"
                  value={filters.sort || ""}
                  onChange={(event) =>
                    setFilterValue("sort", event.target.value)
                  }
                >
                  <option value="">Newest first</option>
                  <option value="interest">Lowest interest</option>
                  <option value="amount">Highest amount</option>
                  <option value="tenure">Longest tenure</option>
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
                    {row.name || row.title}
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
          <AddEditLoanCategory
            item={editing.item}
            onClose={() => setEditing(undefined)}
            onSaved={() => {
              setEditing(undefined);
              setNotice("Category saved successfully");
              refresh();
            }}
          />
        ) : (
          <AddEditEducationLoan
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
        <SingleEducationLoan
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
              Delete {pendingDelete.row.name || pendingDelete.row.title}?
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
