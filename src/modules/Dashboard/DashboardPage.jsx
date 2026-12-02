import { sectionThemes } from "../../sectionThemes";
import SvgPaths from "../../components/common/SvgPaths";
import SectionHero from "../../components/common/SectionHero";
import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  ClipboardList,
  FileCheck2,
  GraduationCap,
  Image,
  Landmark,
  Layers3,
  Map,
  RefreshCw,
  School,
} from "lucide-react";
import { useAuth } from "../../auth/AuthContext";
import { errorText } from "../../api/axiosInstance";
import { countRequests } from "./dashboardApi";

const sections = [
  ["education-levels", "Education Levels", GraduationCap],
  ["skill-development", "Skill Development", BookOpen],
  ["course-selection", "Course Selection", Layers3],
  ["career-route-map", "Career Route Map", Map],
  ["college-selection", "College Selection", School],
  ["banners", "Banners", Image],
  ["scholarships", "Scholarships", Award],
  ["entrance-exams", "Entrance Exams", ClipboardList],
  ["education-loans", "Education Loans", Landmark],
  ["admissions", "Admissions", FileCheck2],
  ["placement-trainings", "Placement Trainings", BriefcaseBusiness],
  ["jobs", "Jobs", BriefcaseBusiness],
];

const sectionPaths = {
  "education-levels": [
    {
      d: "M35 100C76 94 69 57 109 48C130 43 147 49 160 27V100Z",
      fill: "currentColor",
      fillOpacity: 0.12,
    },
    {
      d: "M18 100C60 88 62 46 104 37C127 32 144 40 160 17",
      stroke: "currentColor",
      strokeOpacity: 0.19,
      strokeWidth: 2,
      strokeLinejoin: "round",
      strokeLinecap: "round",
    },
  ],
  "skill-development": [
    {
      d: "M32 100H58V80H83V60H109V40H135V20H160V100Z",
      fill: "currentColor",
      fillOpacity: 0.12,
    },
    {
      d: "M18 100H46V73H72V53H98V33H124V13H160",
      stroke: "currentColor",
      strokeOpacity: 0.19,
      strokeWidth: 2,
      strokeLinejoin: "round",
      strokeLinecap: "round",
    },
  ],
  "course-selection": [
    {
      d: "M29 100L83 64L110 76L160 40V100Z",
      fill: "currentColor",
      fillOpacity: 0.12,
    },
    {
      d: "M33 87L83 53L110 65L160 29",
      stroke: "currentColor",
      strokeOpacity: 0.19,
      strokeWidth: 2,
      strokeLinejoin: "round",
      strokeLinecap: "round",
    },
  ],
  "career-route-map": [
    {
      d: "M34 100C54 83 113 85 109 66C106 49 132 48 160 39V100Z",
      fill: "currentColor",
      fillOpacity: 0.12,
    },
    {
      d: "M23 100C43 75 104 79 99 63C92 42 133 40 160 26",
      stroke: "currentColor",
      strokeOpacity: 0.19,
      strokeWidth: 2,
      strokeLinejoin: "round",
      strokeLinecap: "round",
    },
  ],
  "college-selection": [
    {
      d: "M43 100V66L101 30L160 66V100Z",
      fill: "currentColor",
      fillOpacity: 0.12,
    },
    {
      d: "M32 64L101 21L160 57M62 100V72M88 100V58M114 100V58M140 100V72",
      stroke: "currentColor",
      strokeOpacity: 0.19,
      strokeWidth: 2,
      strokeLinejoin: "round",
      strokeLinecap: "round",
    },
  ],
  banners: [
    {
      d: "M26 100L76 64L101 78L133 50L160 70V100Z",
      fill: "currentColor",
      fillOpacity: 0.12,
    },
    {
      d: "M30 86L76 55L101 69L133 41L160 61",
      stroke: "currentColor",
      strokeOpacity: 0.19,
      strokeWidth: 2,
      strokeLinejoin: "round",
      strokeLinecap: "round",
    },
  ],
  scholarships: [
    {
      d: "M58 100C62 61 92 34 131 34H160V100Z",
      fill: "currentColor",
      fillOpacity: 0.12,
    },
    {
      d: "M43 100C47 54 84 20 131 20H160M72 100C75 70 99 49 131 49H160",
      stroke: "currentColor",
      strokeOpacity: 0.19,
      strokeWidth: 2,
      strokeLinejoin: "round",
      strokeLinecap: "round",
    },
  ],
  "entrance-exams": [
    {
      d: "M49 100L81 70L107 82L160 29V100Z",
      fill: "currentColor",
      fillOpacity: 0.12,
    },
    {
      d: "M41 86L81 59L107 71L160 18",
      stroke: "currentColor",
      strokeOpacity: 0.19,
      strokeWidth: 2,
      strokeLinejoin: "round",
      strokeLinecap: "round",
    },
  ],
  "education-loans": [
    {
      d: "M35 100C76 89 121 61 160 53V100Z",
      fill: "currentColor",
      fillOpacity: 0.12,
    },
    {
      d: "M25 100C60 85 111 53 160 42M50 100C96 90 128 72 160 66",
      stroke: "currentColor",
      strokeOpacity: 0.19,
      strokeWidth: 2,
      strokeLinejoin: "round",
      strokeLinecap: "round",
    },
  ],
  admissions: [
    {
      d: "M49 100V60A39 39 0 0 1 127 60V100Z",
      fill: "currentColor",
      fillOpacity: 0.12,
    },
    {
      d: "M37 100V60A51 51 0 0 1 139 60V100M62 100V60A26 26 0 0 1 114 60V100",
      stroke: "currentColor",
      strokeOpacity: 0.19,
      strokeWidth: 2,
      strokeLinejoin: "round",
      strokeLinecap: "round",
    },
  ],
  "placement-trainings": [
    {
      d: "M40 100L96 42L114 61L143 30L160 47V100Z",
      fill: "currentColor",
      fillOpacity: 0.12,
    },
    {
      d: "M28 100L96 29L114 48L143 17L160 34",
      stroke: "currentColor",
      strokeOpacity: 0.19,
      strokeWidth: 2,
      strokeLinejoin: "round",
      strokeLinecap: "round",
    },
  ],
  jobs: [
    {
      d: "M28 100L59 76L91 84L121 54L160 37V100Z",
      fill: "currentColor",
      fillOpacity: 0.12,
    },
    {
      d: "M24 89L59 64L91 73L121 43L160 26",
      stroke: "currentColor",
      strokeOpacity: 0.19,
      strokeWidth: 2,
      strokeLinejoin: "round",
      strokeLinecap: "round",
    },
  ],
};

export default function Dashboard() {
  const { session } = useAuth();
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const load = useCallback(async () => {
    setLoading(true);
    await Promise.all(
      sections.map(async ([key]) => {
        try {
          const count = await countRequests[key]();
          setStats((current) => ({ ...current, [key]: { count } }));
        } catch (failure) {
          setStats((current) => ({
            ...current,
            [key]: { error: errorText(failure) },
          }));
        }
      }),
    );
    setLoading(false);
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="space-y-7">
      <SectionHero
        title={
          <>
            Welcome,{" "}
            <span className="text-indigo-200">
              {session?.admin?.name || "Administrator"}
            </span>
          </>
        }
        description="Manage the education resources students use to plan their next step."
        label="ISST Admin Dashboard"
        actionLabel={loading ? "Refreshing..." : "Refresh"}
        onAction={load}
        actionIcon={
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
        }
        actionDisabled={loading}
        illustration={
          <svg
            viewBox="0 0 340 220"
            className="h-auto max-h-[190px] w-full"
            fill="none"
            aria-hidden="true"
          >
            {/* Decorative Rings */}
            <circle
              cx="185"
              cy="110"
              r="103"
              stroke="white"
              strokeOpacity="0.15"
            />

            <circle cx="185" cy="110" r="85" fill="white" fillOpacity="0.06" />

            {/* Main Dashboard Window */}
            <rect
              x="65"
              y="35"
              width="240"
              height="155"
              rx="14"
              fill="#EEF2FF"
            />

            {/* Browser Header */}
            <path
              d="M65 49C65 41.3 71.3 35 79 35H291C298.7 35 305 41.3 305 49V62H65V49Z"
              fill="#C7D2FE"
            />

            <circle cx="79" cy="49" r="3" fill="#6366F1" />
            <circle cx="90" cy="49" r="3" fill="#818CF8" />
            <circle cx="101" cy="49" r="3" fill="#A5B4FC" />

            {/* Dashboard Sidebar */}
            <rect x="76" y="73" width="48" height="104" rx="7" fill="#E0E7FF" />

            <path
              d="M85 88H115M85 101H107M85 114H115M85 127H105M85 140H115M85 153H108"
              stroke="#A5B4FC"
              strokeWidth="5"
              strokeLinecap="round"
            />

            {/* Statistics Cards */}
            <rect x="136" y="73" width="48" height="25" rx="5" fill="#C7D2FE" />

            <rect x="190" y="73" width="48" height="25" rx="5" fill="#C7D2FE" />

            <rect x="244" y="73" width="48" height="25" rx="5" fill="#C7D2FE" />

            <path
              d="M146 86H171M200 86H225M254 86H279"
              stroke="#6366F1"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Chart Grid */}
            <path
              d="M139 114H290M139 132H290M139 150H290M139 168H290"
              stroke="#C7D2FE"
              strokeWidth="1"
            />

            {/* Chart Bars */}
            <rect
              x="146"
              y="140"
              width="19"
              height="28"
              rx="4"
              fill="#A5B4FC"
            />

            <rect
              x="175"
              y="121"
              width="19"
              height="47"
              rx="4"
              fill="#818CF8"
            />

            <rect
              x="204"
              y="132"
              width="19"
              height="36"
              rx="4"
              fill="#6366F1"
            />

            <rect
              x="233"
              y="111"
              width="19"
              height="57"
              rx="4"
              fill="#4338CA"
            />

            <rect
              x="262"
              y="104"
              width="19"
              height="64"
              rx="4"
              fill="#6366F1"
            />

            {/* Floating Analytics Card */}
            <rect x="18" y="128" width="84" height="63" rx="10" fill="white" />

            <path
              d="M29 174L43 157L56 164L75 141L90 145"
              stroke="#6366F1"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <path d="M29 174H90" stroke="#E0E7FF" strokeWidth="2" />

            {/* Floating Graduation Cap Card */}
            <rect x="262" y="12" width="64" height="58" rx="12" fill="white" />

            <path d="M272 34L294 23L316 34L294 45L272 34Z" fill="#6366F1" />

            <path d="M281 39V49C289 56 299 56 307 49V39" fill="#4338CA" />

            <path
              d="M316 34V49"
              stroke="#6366F1"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Decorative Elements */}
            <path
              d="M28 55V69M21 62H35M320 145V159M313 152H327"
              stroke="#C7D2FE"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            <circle cx="44" cy="105" r="4" fill="#A5B4FC" />
            <circle cx="315" cy="100" r="3" fill="#C7D2FE" />
            <circle cx="138" cy="19" r="3" fill="#A5B4FC" />
          </svg>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {sections.map(([key, title, Icon]) => (
          <Link
            key={key}
            to={`/admin/${key}`}
            className={`group relative isolate min-w-0 overflow-hidden rounded-2xl border bg-gradient-to-br p-5 text-slate-900 shadow-sm transition hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:p-6 ${sectionThemes[key].card}`}
          >
            <SvgPaths
              paths={sectionPaths[key]}
              className={`pointer-events-none absolute bottom-0 right-0 -z-10 h-24 w-36 sm:h-28 sm:w-44 ${sectionThemes[key].accent}`}
            />
            <div className="flex items-center justify-between">
              <span
                className={`rounded-xl bg-white/80 p-3 shadow-sm ${sectionThemes[key].accent}`}
              >
                <Icon size={22} />
              </span>
              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className={`transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${sectionThemes[key].accent}`}
              />
            </div>
            <h2 className="mt-4 text-sm font-semibold text-slate-700">
              {title}
            </h2>
            <p className="mt-1 text-3xl font-bold tabular-nums">
              {stats[key]?.count ?? (loading ? "…" : "—")}
            </p>
            {stats[key]?.error && (
              <p
                role="status"
                className="mt-2 break-words text-xs text-red-700"
              >
                {stats[key].error}
              </p>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
