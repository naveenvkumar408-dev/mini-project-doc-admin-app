import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  LuMapPin,
  LuPencil,
  LuSave,
  LuStethoscope,
} from "react-icons/lu";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";

const DoctorProfile = () => {
  const { dToken, profileData, getProfileData, setProfileData, backendUrl } =
    useContext(DoctorContext);
  const { currency } = useContext(AppContext);
  const [isEdit, setIsEdit] = useState(false);

  const updateProfile = async () => {
    try {
      const updateData = {
        address: profileData.address,
        fees: profileData.fees,
        available: profileData.available,
      };

      const { data } = await axios.post(
        backendUrl + "/api/doctor/update-profile",
        updateData,
        { headers: { dToken } }
      );

      if (data.success) {
        toast.success(data.message);
        setIsEdit(false);
        getProfileData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
      console.log(error);
    }
  };

  useEffect(() => {
    if (dToken) {
      getProfileData();
    }
  }, [dToken, getProfileData]);

  return (
    profileData && (
      <div className="max-w-5xl space-y-5">
        <div>
          <span className="inline-block rounded-full bg-accent-light px-3 py-1 text-xs font-semibold text-primary-dark">
            Account Settings
          </span>
          <h1 className="mt-2 text-2xl font-bold text-ink">Doctor Profile</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Portrait */}
          <div className="lg:col-span-4 rounded-2xl border border-border bg-gradient-to-b from-accent-light/55 to-white overflow-hidden flex items-end justify-center min-h-[260px]">
            <img
              className="w-full h-full max-h-[340px] object-cover object-top"
              src={profileData.image}
              alt={profileData.name}
            />
          </div>

          {/* Info Card */}
          <div className="lg:col-span-8 card-surface p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-border">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-ink">
                  {profileData.name}
                </h2>
                <div className="mt-2 flex flex-wrap items-center gap-2.5 text-sm">
                  <span className="inline-flex items-center gap-1.5 font-medium text-muted">
                    <LuStethoscope className="w-4 h-4 text-primary" />
                    {profileData.degree} — {profileData.speciality}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-accent-light/70 px-3 py-0.5 text-xs font-semibold text-primary-dark">
                    {profileData.experience}
                  </span>
                </div>
              </div>

              {isEdit ? (
                <button
                  type="button"
                  onClick={updateProfile}
                  className="btn-primary px-6 py-2.5 shrink-0"
                >
                  <LuSave className="w-4 h-4" />
                  <span>Save</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsEdit(true)}
                  className="btn-outline-emerald px-6 py-2.5 shrink-0"
                >
                  <LuPencil className="w-4 h-4" />
                  <span>Edit</span>
                </button>
              )}
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted">
                About
              </p>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {profileData.about}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-border text-sm">
              <div className="rounded-xl bg-surface border border-border p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Appointment Fee
                </p>
                <div className="mt-2 flex items-center gap-2 font-bold text-ink text-lg">
                  <span className="text-primary-dark">{currency}</span>
                  {isEdit ? (
                    <input
                      type="number"
                      className="input-field max-w-[140px]"
                      onChange={(e) =>
                        setProfileData((prev) => ({
                          ...prev,
                          fees: e.target.value,
                        }))
                      }
                      value={profileData.fees}
                      aria-label="Appointment Fee"
                    />
                  ) : (
                    <span>{profileData.fees}</span>
                  )}
                </div>
              </div>

              <div className="rounded-xl bg-surface border border-border p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted flex items-center gap-1.5">
                  <LuMapPin className="w-3.5 h-3.5 text-primary" />
                  <span>Clinic Address</span>
                </p>
                {isEdit ? (
                  <div className="mt-2 flex flex-col gap-2">
                    <input
                      type="text"
                      className="input-field"
                      onChange={(e) =>
                        setProfileData((prev) => ({
                          ...prev,
                          address: { ...prev.address, line1: e.target.value },
                        }))
                      }
                      value={profileData.address.line1}
                      aria-label="Address line 1"
                    />
                    <input
                      type="text"
                      className="input-field"
                      onChange={(e) =>
                        setProfileData((prev) => ({
                          ...prev,
                          address: { ...prev.address, line2: e.target.value },
                        }))
                      }
                      value={profileData.address.line2}
                      aria-label="Address line 2"
                    />
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-ink/85 leading-relaxed">
                    {profileData.address.line1}
                    <br />
                    {profileData.address.line2}
                  </p>
                )}
              </div>
            </div>

            <div className="pt-2">
              <label className="inline-flex items-center gap-2.5 text-sm font-medium text-ink cursor-pointer select-none">
                <input
                  onChange={() =>
                    isEdit &&
                    setProfileData((prev) => ({
                      ...prev,
                      available: !prev.available,
                    }))
                  }
                  checked={profileData.available}
                  type="checkbox"
                  disabled={!isEdit}
                  className="w-4 h-4 rounded accent-primary cursor-pointer disabled:cursor-not-allowed"
                />
                <span>Available for appointments</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default DoctorProfile;
