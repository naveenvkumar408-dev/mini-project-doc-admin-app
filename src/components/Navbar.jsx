import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { LuHeartPulse, LuLogOut } from "react-icons/lu";
import { AdminContext } from "../context/AdminContext";
import { DoctorContext } from "../context/DoctorContext";

const Navbar = () => {
  const { aToken, setAToken } = useContext(AdminContext);
  const { dToken, setDToken } = useContext(DoctorContext);
  const navigate = useNavigate();

  const logout = () => {
    navigate("/");
    if (aToken) {
      setAToken("");
      localStorage.removeItem("aToken");
    }
    if (dToken) {
      setDToken("");
      localStorage.removeItem("dToken");
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-white/95 backdrop-blur-md">
      <div className="px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() =>
              navigate(aToken ? "/admin-dashboard" : "/doctor-dashboard")
            }
            className="flex items-center gap-2.5 group"
            aria-label="Docora Dashboard"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-dark to-primary text-white flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-105">
              <LuHeartPulse className="w-5 h-5" />
            </span>
            <span className="font-heading text-xl font-extrabold tracking-tight text-ink">
              Docora
            </span>
          </button>

          <span className="inline-flex items-center rounded-full bg-accent-light/70 border border-accent-light px-3 py-1 text-xs font-semibold text-primary-dark">
            {aToken ? "Admin" : "Doctor"}
          </span>
        </div>

        <button
          type="button"
          onClick={logout}
          className="btn-primary px-5 py-2 text-xs sm:text-sm"
        >
          <LuLogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
