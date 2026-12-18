import React, { useContext, useEffect, useState } from "react";
import {
  LuCircleCheck,
  LuCircleX,
  LuSearch,
  LuX,
} from "react-icons/lu";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";

const DoctorAppointment = () => {
  const { dToken, appointments, getAppointments, completeAppointment } =
    useContext(DoctorContext);
  const { calculateAge, slotDateFormat, currency } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (dToken) {
      getAppointments();
    }
  }, [dToken, getAppointments]);

  const filteredAppointments = appointments.filter((item) =>
    item.userData.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full max-w-6xl space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-accent-light px-3 py-1 text-xs font-semibold text-primary-dark">
            Patient Queue
          </span>
          <h1 className="mt-2 text-2xl font-bold text-ink">All Appointments</h1>
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-72">
          <LuSearch className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search by patient name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search appointments by patient name"
            className="input-field pl-10 pr-9"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
            >
              <LuX className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="card-surface overflow-hidden text-sm">
        <div className="hidden md:grid grid-cols-[0.5fr_2fr_1fr_0.8fr_2.4fr_1fr_1.2fr] gap-2 py-3.5 px-6 border-b border-border text-xs font-bold uppercase tracking-wider text-muted bg-surface">
          <p>#</p>
          <p>Patient</p>
          <p>Payment</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Fees</p>
          <p>Action</p>
        </div>

        <div className="max-h-[72vh] overflow-y-auto hide-scrollbar divide-y divide-border">
          {filteredAppointments.length > 0 ? (
            filteredAppointments.map((item, index) => (
              <div
                key={item._id || index}
                className="flex flex-wrap justify-between gap-3 md:grid md:grid-cols-[0.5fr_2fr_1fr_0.8fr_2.4fr_1fr_1.2fr] md:gap-2 items-center text-muted py-3.5 px-5 sm:px-6 hover:bg-surface/70 transition-colors"
              >
                <p className="hidden md:block font-medium text-ink">
                  {index + 1}
                </p>

                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    className="w-9 h-9 rounded-full object-cover border border-border shrink-0"
                    src={item.userData.image}
                    alt={item.userData.name}
                  />
                  <p className="font-medium text-ink truncate">
                    {item.userData.name}
                  </p>
                </div>

                <div>
                  <span className="inline-flex items-center rounded-full border border-accent-light bg-accent-light/50 px-2.5 py-0.5 text-xs font-semibold text-primary-dark">
                    {item.payment ? "Online" : "Cash"}
                  </span>
                </div>

                <p className="hidden md:block">
                  {calculateAge(item.userData.dob)}
                </p>

                <p className="text-xs sm:text-sm text-ink/85">
                  {slotDateFormat(item.slotDate)}, {item.slotTime}
                </p>

                <p className="font-semibold text-ink">
                  {currency}
                  {item.amount}
                </p>

                <div>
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
                      onClick={() => completeAppointment(item._id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-primary bg-accent-light/40 px-3 py-1.5 text-xs font-semibold text-primary-dark hover:bg-primary hover:text-white transition-colors"
                    >
                      <LuCircleCheck className="w-3.5 h-3.5" />
                      <span>Complete</span>
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-muted py-12">
              No appointments found
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorAppointment;
