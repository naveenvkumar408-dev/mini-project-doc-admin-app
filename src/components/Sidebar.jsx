import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import {
  LuCalendarCheck,
  LuLayoutDashboard,
  LuUser,
  LuUserPlus,
  LuUsers,
} from "react-icons/lu";
import { AdminContext } from "../context/AdminContext";
import { DoctorContext } from "../context/DoctorContext";

const adminLinks = [
  { label: "Dashboard", path: "/admin-dashboard", icon: LuLayoutDashboard },
  { label: "Appointments", path: "/all-appointments", icon: LuCalendarCheck },
  { label: "Add Doctor", path: "/add-doctor", icon: LuUserPlus },
  { label: "Doctors List", path: "/doctor-list", icon: LuUsers },
];

const doctorLinks = [
  { label: "Dashboard", path: "/doctor-dashboard", icon: LuLayoutDashboard },
  { label: "Appointments", path: "/doctor-appointments", icon: LuCalendarCheck },
  { label: "Profile", path: "/doctor-profile", icon: LuUser },
];

const Sidebar = () => {
  const { aToken } = useContext(AdminContext);
  const { dToken } = useContext(DoctorContext);

  const links = aToken ? adminLinks : dToken ? doctorLinks : [];

  return (
    <aside className="w-16 md:w-64 shrink-0 border-r border-border bg-white py-5">
      <p className="hidden md:block px-6 mb-3 text-[11px] font-bold uppercase tracking-wider text-muted">
        {aToken ? "Admin Menu" : "Doctor Menu"}
      </p>

      <nav aria-label="Sidebar Navigation" className="flex flex-col gap-1">
        {links.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              title={item.label}
              aria-label={item.label}
              className={({ isActive }) =>
                `flex items-center justify-center md:justify-start gap-3 py-3.5 px-3 md:px-6 text-sm transition-colors ${
                  isActive
                    ? "bg-accent-light/65 text-primary-dark border-r-4 border-primary font-semibold"
                    : "text-muted hover:bg-surface hover:text-ink font-medium"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`w-5 h-5 shrink-0 ${
                      isActive ? "text-primary" : "text-muted"
                    }`}
                  />
                  <span className="hidden md:block truncate">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
