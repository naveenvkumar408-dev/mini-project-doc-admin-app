import React, { useContext, useEffect } from "react";
import { LuStethoscope, LuTrash2 } from "react-icons/lu";
import { AdminContext } from "../../context/AdminContext";

const Doctorlist = () => {
  const { doctors, aToken, getAllDoctors, changeAvailability, deleteDoctor } =
    useContext(AdminContext);

  useEffect(() => {
    if (aToken) {
      getAllDoctors();
    }
  }, [aToken, getAllDoctors]);

  return (
    <div className="max-w-7xl space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="inline-block rounded-full bg-accent-light px-3 py-1 text-xs font-semibold text-primary-dark">
            Medical Directory
          </span>
          <h1 className="mt-2 text-2xl font-bold text-ink">All Doctors</h1>
        </div>

        <span className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-ink">
          <span className="w-2 h-2 rounded-full bg-secondary" />
          <span>
            {doctors.length} {doctors.length === 1 ? "Doctor" : "Doctors"}
          </span>
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
        {doctors.map((item, index) => (
          <div
            key={item._id || index}
            className="group card-surface overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:border-secondary/70 hover:shadow-lg"
          >
            <div className="relative aspect-[4/3.6] bg-gradient-to-b from-accent-light/45 to-surface overflow-hidden">
              <img
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                src={item.image}
                alt={item.name}
              />
              <span
                className={`absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur-xs border ${
                  item.available
                    ? "bg-white/95 text-primary-dark border-accent-light"
                    : "bg-white/95 text-muted border-border"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    item.available ? "bg-secondary" : "bg-muted"
                  }`}
                />
                {item.available ? "Available" : "Unavailable"}
              </span>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-ink line-clamp-1">
                  {item.name}
                </h2>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                  <LuStethoscope className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span className="truncate">{item.speciality}</span>
                </p>
              </div>

              <div className="pt-3 border-t border-border/80 flex items-center justify-between gap-2">
                <label className="inline-flex items-center gap-2 text-xs font-medium text-ink cursor-pointer select-none">
                  <input
                    onChange={() => changeAvailability(item._id)}
                    type="checkbox"
                    checked={item.available}
                    className="w-4 h-4 rounded accent-primary cursor-pointer"
                  />
                  <span>Available</span>
                </label>

                <button
                  type="button"
                  onClick={() => deleteDoctor(item._id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-600 hover:text-white transition-colors"
                >
                  <LuTrash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Doctorlist;
