import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  LuCalendarCheck,
  LuCircleCheck,
  LuCircleX,
  LuClock,
  LuListChecks,
  LuStethoscope,
  LuUsers,
} from "react-icons/lu";
import { AdminContext } from "../../context/AdminContext";
import { AppContext } from "../../context/AppContext";

const Dashboard = () => {
  const { aToken, getDashData, dashData, cancelAppointment } =
    useContext(AdminContext);
  const navigate = useNavigate();
  const { slotDateFormat } = useContext(AppContext);

  useEffect(() => {
    if (aToken) {
      getDashData();
      navigate("/admin-dashboard");
    }
  }, [aToken, getDashData, navigate]);

  const stats = dashData
    ? [
        {
          label: "Doctors",
          value: dashData.doctors,
          icon: LuStethoscope,
          onClick: () => navigate("/doctor-list"),
        },
        {
          label: "Appointments",
          value: dashData.appointments,
          icon: LuCalendarCheck,
          onClick: () => navigate("/all-appointments"),
        },
        {
          label: "Patients",
          value: dashData.patients,
          icon: LuUsers,
        },
      ]
    : [];

  return (
    dashData && (
      <div className="max-w-6xl space-y-6">
        <div>
          <span className="inline-block rounded-full bg-accent-light px-3 py-1 text-xs font-semibold text-primary-dark">
            Admin Overview
          </span>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-ink">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted">
            Monitor doctors, scheduled visits, and recent booking activity.
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                onClick={stat.onClick}
                className={`card-surface p-5 flex items-center gap-4 transition-all duration-200 ${
                  stat.onClick
                    ? "cursor-pointer hover:-translate-y-0.5 hover:border-secondary/70 hover:shadow-md"
                    : ""
                }`}
              >
                <span className="w-13 h-13 rounded-2xl bg-accent-light/70 text-primary-dark flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6" />
                </span>
                <div>
                  <p className="text-2xl font-bold text-ink">{stat.value}</p>
                  <p className="text-xs sm:text-sm font-medium text-muted">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Latest Bookings */}
        <div className="card-surface overflow-hidden">
          <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-border bg-white">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-accent-light/70 text-primary flex items-center justify-center">
                <LuListChecks className="w-4 h-4" />
              </span>
              <h2 className="text-base font-bold text-ink">Latest Bookings</h2>
            </div>
            <span className="text-xs font-medium text-muted">
              {dashData.latestappointments.length} recent
            </span>
          </div>

          <div className="divide-y divide-border">
            {dashData.latestappointments.map((item, index) => (
              <div
                key={item._id || index}
                className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 hover:bg-surface/80 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <img
                    className="w-11 h-11 rounded-xl object-cover object-top bg-accent-light/40 border border-border shrink-0"
                    src={item.docData.image}
                    alt={item.docData.name}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink truncate">
                      {item.docData.name}
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-muted">
                      <LuClock className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>{slotDateFormat(item.slotDate)}</span>
                    </p>
                  </div>
                </div>

                <div className="shrink-0">
                  {item.cancelled ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                      <LuCircleX className="w-3.5 h-3.5" />
                      <span>Cancelled</span>
                    </span>
                  ) : item.isCompleted ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-accent-light bg-accent-light/60 px-3 py-1 text-xs font-semibold text-primary-dark">
                      <LuCircleCheck className="w-3.5 h-3.5 text-primary" />
                      <span>Completed</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => cancelAppointment(item._id)}
                      title="Cancel Appointment"
                      aria-label={`Cancel appointment with ${item.docData.name}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-medium text-muted hover:border-red-300 hover:bg-red-50 hover:text-red-600 transition-colors"
                    >
                      <LuCircleX className="w-3.5 h-3.5" />
                      <span>Cancel</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  );
};

export default Dashboard;
