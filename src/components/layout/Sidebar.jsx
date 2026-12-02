import { sectionThemes } from "../../sectionThemes";
import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ChevronDown, ChevronRight, X } from "lucide-react";
import SvgPaths from "../common/SvgPaths";

const iconPaths = {
  dashboard:
    "M3.5 12.5h7v8h-7zM13.5 3.5h7v8h-7zM3.5 3.5h7v6h-7zM13.5 14.5h7v6h-7z",
  education: "m2.5 9 9.5-5 9.5 5-9.5 5-9.5-5Zm4 2v5c3 3 8 3 11 0v-5m4-2v6",
  guidance:
    "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17Zm3.5 5-2 5-5 2 2-5 5-2Z",
  skills: "m13 2.5-9 11h7l-1 8 10-12h-7l1-7ZM5 5v3M3.5 6.5h3",
  courses:
    "M4 5.5h5.5A2.5 2.5 0 0 1 12 8v11a4 4 0 0 0-3-1.5H4zM20 5.5h-5.5A2.5 2.5 0 0 0 12 8m8-2.5v12h-5a4 4 0 0 0-3 1.5M7 9h2m-2 4h2m6-4h2m-2 4h2",
  roadmap:
    "M4 20h4c2 0 3-1 3-3v-2c0-2 1-3 3-3h3c2 0 3-1 3-3V7m-3 3 3-3 3 3M4 20a2 2 0 1 1 0-4 2 2 0 0 1 0 4ZM13 4h4l-1 1.5L17 7h-4v2",
  colleges: "m3 9 9-5 9 5H3Zm2 11v-8m5 8v-8m4 8v-8m5 8v-8M3 20h18",
  banners: "M3 5h18v14H3zM3 15l4-4 4 4 4-3 6 5m-4-8h.1",
  scholarships:
    "M12 3 14.6 8.3 20.5 9.2 16.2 13.4 17.2 19.3 12 16.5 6.8 19.3 7.8 13.4 3.5 9.2 9.4 8.3 12 3Z",
  exams: "M8 5H5v16h14V5h-3m-8 0V3h8v4H8zm0 7 1 1 2-2m2 1h3m-8 5h8",
  loans: "M4 6h16v12H4zM4 9h16m-9 3h3l-3 4m0-3h3",
  admissions: "M5 3h10l4 4v14H5zm10 0v5h4M8 14l2 2 5-5",
  training: "M3 4h18v12H3zM8 20l4-4 4 4m-8-9 3 2 5-5",
  jobs: "M3 8h18v12H3zm5 0V4h8v4M3 13l9 2 9-2m-9 1v3",
  categories: "M4 4h8l8 8-8 8-8-8zm4 4h.1",
  logout: "M10 4H4v16h6m3-12 4 4-4 4m-4-4h12",
};

const sharedIconColors = {
  dashboard: "bg-violet-100 text-violet-700",
  guidance: "bg-purple-100 text-purple-700",
};

const guidance = [
  { path: "skill-development", label: "Skill Development", icon: "skills" },
  { path: "course-selection", label: "Course Selection", icon: "courses" },
  { path: "career-route-map", label: "Career Route Map", icon: "roadmap" },
  { path: "college-selection", label: "College Selection", icon: "colleges" },
];

const resources = [
  {
    path: "entrance-exams",
    label: "Entrance Exams",
    category: "Exam Categories",
    icon: "exams",
  },
  {
    path: "education-loans",
    label: "Education Loans",
    category: "Loan Categories",
    icon: "loans",
  },
  {
    path: "admissions",
    label: "Admissions",
    category: "Admission Categories",
    icon: "admissions",
  },
  {
    path: "placement-trainings",
    label: "Placement Trainings",
    category: "Placement Categories",
    icon: "training",
  },
  {
    path: "jobs",
    label: "Jobs",
    category: "Job Categories",
    icon: "jobs",
  },
];

const isGuidanceRoute = (pathname) =>
  guidance.some(
    ({ path }) =>
      pathname === `/admin/${path}` || pathname.startsWith(`/admin/${path}/`),
  );

export default function Sidebar({
  adminName,
  collapsed,
  mobileOpen,
  onClose,
  onExpand,
  onLogout,
}) {
  const { pathname } = useLocation();
  const guidanceActive = isGuidanceRoute(pathname);
  const activeResource = resources.find(
    ({ path }) =>
      pathname === `/admin/${path}` || pathname.startsWith(`/admin/${path}/`),
  )?.path;

  const [guidanceOpen, setGuidanceOpen] = useState(guidanceActive);
  const [openResource, setOpenResource] = useState(activeResource);
  const name = adminName?.trim() || "Admin";
  const hideCollapsed = collapsed ? "lg:hidden" : "";

  useEffect(() => {
    if (activeResource) setOpenResource(activeResource);
  }, [activeResource, pathname]);

  useEffect(() => {
    if (isGuidanceRoute(pathname)) setGuidanceOpen(true);
  }, [pathname]);

  const menuClass = (active, nested = false) =>
    `group relative flex w-full items-center gap-2.5 overflow-hidden rounded-2xl border text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] ${
      nested
        ? "min-h-[40px] px-2 py-1 text-[12px]"
        : "min-h-[52px] px-2.5 py-1.5 text-[13px]"
    } ${
      active
        ? "border-white bg-white/90 font-semibold text-[#4338CA] shadow-[0_5px_15px_rgba(67,56,202,0.12)] before:absolute before:left-0 before:top-2 before:bottom-2 before:w-[3px] before:rounded-r-full before:bg-[#6366F1]"
        : "border-transparent font-medium text-slate-800 hover:border-white/80 hover:bg-white/60 hover:text-[#4338CA]"
    } ${collapsed ? "lg:justify-center lg:px-1 lg:gap-0" : ""}`;

  const menuIcon = (icon, active, nested = false, path) => (
    <span
      className={`flex shrink-0 items-center justify-center rounded-xl transition-shadow group-hover:shadow-sm ${nested ? "h-7 w-7" : "h-9 w-9"} ${sectionThemes[path?.split("/")[0]]?.badge ?? sharedIconColors[icon]} ${active ? "ring-1 ring-current/20" : ""}`}
    >
      <SvgPaths
        viewBox="0 0 24 24"
        className={nested ? "h-4 w-4" : "h-5 w-5"}
        paths={[
          {
            d: iconPaths[icon],
            stroke: "currentColor",
            strokeWidth: active ? 2.2 : 1.75,
            strokeLinecap: "round",
            strokeLinejoin: "round",
          },
        ]}
      />
    </span>
  );

  const section = (label) => (
    <div
      className={`flex items-center gap-2 px-2.5 pb-1 pt-4 ${hideCollapsed}`}
    >
      <span className="h-px w-3 bg-[#6366F1]" />
      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
        {label}
      </span>
    </div>
  );

  const item = ({ path, label, icon }, nested = false) => (
    <NavLink
      key={path}
      to={`/admin/${path}`}
      end={path !== "scholarships"}
      title={label}
      onClick={onClose}
      className={({ isActive }) => menuClass(isActive, nested)}
    >
      {({ isActive }) => (
        <>
          {menuIcon(icon, isActive, nested, path)}
          <span className={`min-w-0 flex-1 leading-snug ${hideCollapsed}`}>
            {label}
          </span>
          {isActive && (
            <ChevronRight
              size={15}
              className={`shrink-0 text-[#6366F1] ${hideCollapsed}`}
              aria-hidden="true"
            />
          )}
        </>
      )}
    </NavLink>
  );

  const dropdown = ({ label, icon, active, expanded, id, onClick, path }) => (
    <button
      type="button"
      title={label}
      aria-expanded={Boolean(expanded)}
      aria-controls={id}
      onClick={onClick}
      className={menuClass(active)}
    >
      {menuIcon(icon, active, false, path)}
      <span className={`min-w-0 flex-1 leading-snug ${hideCollapsed}`}>
        {label}
      </span>
      <ChevronDown
        size={15}
        aria-hidden="true"
        className={`shrink-0 transition-transform duration-200 ${expanded ? "rotate-180" : ""} ${hideCollapsed}`}
      />
    </button>
  );

  const submenuClass = `ml-5 mt-1 space-y-1 border-l border-[#A5B4FC] pl-2 ${hideCollapsed}`;

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-slate-900/45 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 isolate flex w-[260px] max-w-[90vw] flex-col overflow-hidden border-r border-indigo-100 bg-[#EEF2FF] text-slate-800 shadow-[5px_0_28px_rgba(49,46,129,0.08)] transition-[width,transform] duration-200 ${collapsed ? "lg:w-[76px]" : "lg:w-[260px]"} ${mobileOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        {/* Fixed artwork behind the entire sidebar, not behind each menu item. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-bottom bg-no-repeat"
          style={{ backgroundImage: "url('/sidebar-bg.svg')" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white/5 via-white/45 to-white/15"
        />

        {/* Branding */}
        <div
          className={`flex h-[76px] shrink-0 items-center justify-between px-4 ${collapsed ? "lg:justify-center lg:px-2" : ""}`}
        >
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white bg-white/90 p-1 shadow-sm">
              <img
                src="/logo.png"
                alt="ISST Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className={`min-w-0 ${hideCollapsed}`}>
              <div className="truncate text-[19px] font-extrabold tracking-tight text-[#312E81]">
                ISST Admin
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                Management Portal
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-1.5 text-slate-600 hover:bg-white lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Independently scrolling navigation; artwork remains stationary. */}
        <nav
          aria-label="Admin navigation"
          className={`min-h-0 flex-1 space-y-1.5 overflow-y-auto overflow-x-hidden px-3 pb-5 pt-1 [scrollbar-width:thin] [scrollbar-color:#60A5FA_transparent] [&::-webkit-scrollbar]:w-[5px] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-blue-400 [&::-webkit-scrollbar-track]:bg-transparent ${collapsed ? "lg:px-2" : ""}`}
        >
          {section("Overview")}
          {item({
            path: "dashboard",
            label: "Dashboard",
            icon: "dashboard",
          })}

          {section("Management")}
          {item({ path: "banners", label: "Banners", icon: "banners" })}
          {item({
            path: "education-levels",
            label: "Education Levels",
            icon: "education",
          })}
          {dropdown({
            label: "Guidance",
            icon: "guidance",
            active: guidanceActive,
            expanded: guidanceOpen,
            id: "guidance-menu",
            onClick: () => {
              if (collapsed) onExpand?.();
              setGuidanceOpen((open) => collapsed || !open);
            },
          })}
          <div
            id="guidance-menu"
            hidden={!guidanceOpen}
            className={submenuClass}
          >
            {guidance.map((entry) => item(entry, true))}
          </div>

          {section("Resources")}
          {item({
            path: "scholarships",
            label: "Scholarships",
            icon: "scholarships",
          })}
          {resources.map(({ path, label, category, icon }) => {
            const expanded = openResource === path;
            return (
              <div key={path}>
                {dropdown({
                  label,
                  icon,
                  path,
                  active: activeResource === path,
                  expanded,
                  id: `${path}-menu`,
                  onClick: () => {
                    if (collapsed) onExpand?.();
                    setOpenResource(collapsed || !expanded ? path : undefined);
                  },
                })}
                <div
                  id={`${path}-menu`}
                  hidden={!expanded}
                  className={submenuClass}
                >
                  {item(
                    {
                      path: `${path}/categories`,
                      label: category,
                      icon: "categories",
                    },
                    true,
                  )}
                  {item({ path, label: `All ${label}`, icon }, true)}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Fixed footer */}
        <div
          className={`shrink-0 border-t border-white/70 bg-white/30 p-3 backdrop-blur-sm ${collapsed ? "lg:px-2" : ""}`}
        >
          <NavLink
            to="/admin/profile"
            aria-label="Admin profile"
            onClick={onClose}
            className={`mb-2 flex items-center gap-2 rounded-xl hover:bg-white/75 focus-visible:ring-2 focus-visible:ring-indigo-400 px-2 py-1.5 ${collapsed ? "lg:justify-center lg:px-0" : ""}`}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#6366F1] to-[#4338CA] text-sm font-semibold text-white shadow-sm">
              {name.charAt(0).toUpperCase()}
            </div>
            <div className={`min-w-0 ${hideCollapsed}`}>
              <div className="truncate text-xs font-bold text-[#312E81]">
                {name}
              </div>
              <div className="text-[11px] text-slate-500">Administrator</div>
            </div>
          </NavLink>
          <button
            type="button"
            onClick={onLogout}
            title="Sign out"
            className={`group flex min-h-[48px] w-full items-center gap-2.5 rounded-2xl border border-rose-200 bg-white/85 px-3 text-sm font-semibold text-rose-600 shadow-[0_4px_14px_rgba(225,29,72,0.08)] transition-colors hover:border-rose-300 hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 ${collapsed ? "lg:justify-center lg:px-1" : ""}`}
          >
            <SvgPaths
              viewBox="0 0 24 24"
              className="h-5 w-5 shrink-0"
              paths={[
                {
                  d: iconPaths.logout,
                  stroke: "currentColor",
                  strokeWidth: 1.75,
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                },
              ]}
            />
            <span className={`flex-1 text-left ${hideCollapsed}`}>Logout</span>
            <ChevronRight
              size={16}
              className={`shrink-0 ${hideCollapsed}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </aside>
    </>
  );
}
