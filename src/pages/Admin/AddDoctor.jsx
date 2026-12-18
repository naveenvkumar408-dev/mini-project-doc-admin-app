import React, { useContext, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { LuUpload, LuUserPlus } from "react-icons/lu";
import { assets } from "../../assets/assets";
import { AdminContext } from "../../context/AdminContext";

const AddDoctor = () => {
  const [docImg, setDocImg] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmali] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [experience, setExperience] = useState("1 Year");
  const [fees, setFees] = useState("");
  const [about, setAbout] = useState("");
  const [speciality, setSpeciality] = useState("General physician");
  const [degree, setDegree] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");

  const { backendUrl, aToken } = useContext(AdminContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (!docImg) {
        return toast.error("Image not selected");
      }

      const formData = new FormData();

      formData.append("image", docImg);
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("experience", experience);
      formData.append("fees", Number(fees));
      formData.append("about", about);
      formData.append("speciality", speciality);
      formData.append("degree", degree);
      formData.append(
        "address",
        JSON.stringify({ line1: address1, line2: address2 })
      );

      const { data } = await axios.post(
        backendUrl + "/api/admin/add-doctor",
        formData,
        { headers: { aToken } }
      );

      if (data.success) {
        toast.success(data.message);
        setDocImg(false);
        setName("");
        setEmali("");
        setPassword("");
        setFees("");
        setAbout("");
        setAddress1("");
        setAddress2("");
        setDegree("");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
      console.log(error);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="w-full max-w-4xl space-y-5">
      <div>
        <span className="inline-block rounded-full bg-accent-light px-3 py-1 text-xs font-semibold text-primary-dark">
          Onboarding
        </span>
        <h1 className="mt-2 text-2xl font-bold text-ink">Add Doctor</h1>
        <p className="mt-1 text-sm text-muted">
          Create a new specialist account and publish their profile to Docora.
        </p>
      </div>

      <div className="card-surface p-6 sm:p-8 max-h-[82vh] overflow-y-auto hide-scrollbar">
        {/* Image Upload */}
        <div className="flex items-center gap-4 pb-6 mb-6 border-b border-border">
          <label
            htmlFor="doc-img"
            className="relative cursor-pointer group shrink-0"
          >
            <img
              className="w-20 h-20 rounded-2xl object-cover bg-accent-light/40 border-2 border-dashed border-secondary/60 group-hover:opacity-85 transition-opacity"
              src={docImg ? URL.createObjectURL(docImg) : assets.upload_area}
              alt="Upload doctor preview"
            />
            {!docImg && (
              <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center shadow-xs">
                <LuUpload className="w-3.5 h-3.5" />
              </span>
            )}
          </label>
          <input
            onChange={(e) => setDocImg(e.target.files[0])}
            type="file"
            id="doc-img"
            accept="image/*"
            hidden
          />
          <div>
            <p className="text-sm font-semibold text-ink">
              Upload doctor picture
            </p>
            <p className="text-xs text-muted mt-0.5">
              Click the thumbnail to select a portrait photo.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-sm">
          {/* Left column */}
          <div className="flex flex-col gap-4">
            <div>
              <label
                htmlFor="doc-name"
                className="block font-semibold text-ink mb-1.5"
              >
                Doctor Name
              </label>
              <input
                id="doc-name"
                onChange={(e) => setName(e.target.value)}
                value={name}
                className="input-field"
                type="text"
                placeholder="Dr. Full Name"
                required
              />
            </div>

            <div>
              <label
                htmlFor="doc-email"
                className="block font-semibold text-ink mb-1.5"
              >
                Doctor Email
              </label>
              <input
                id="doc-email"
                onChange={(e) => setEmali(e.target.value)}
                value={email}
                className="input-field"
                type="email"
                placeholder="doctor@docora.com"
                required
              />
            </div>

            <div>
              <label
                htmlFor="doc-password"
                className="block font-semibold text-ink mb-1.5"
              >
                Doctor Password
              </label>
              <div className="relative">
                <input
                  id="doc-password"
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  className="input-field pr-11"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide Password" : "Show Password"}
                  title={showPassword ? "Hide Password" : "Show Password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-primary transition-colors"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="doc-experience"
                className="block font-semibold text-ink mb-1.5"
              >
                Experience
              </label>
              <select
                id="doc-experience"
                onChange={(e) => setExperience(e.target.value)}
                value={experience}
                className="input-field"
              >
                {Array.from({ length: 10 }, (_, i) => (
                  <option key={i + 1} value={`${i + 1} Year`}>
                    {i + 1} Year
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="doc-fees"
                className="block font-semibold text-ink mb-1.5"
              >
                Fees
              </label>
              <input
                id="doc-fees"
                onChange={(e) => setFees(e.target.value)}
                value={fees}
                className="input-field"
                type="number"
                placeholder="Consultation fees"
                required
              />
            </div>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-4">
            <div>
              <label
                htmlFor="doc-speciality"
                className="block font-semibold text-ink mb-1.5"
              >
                Speciality
              </label>
              <select
                id="doc-speciality"
                onChange={(e) => setSpeciality(e.target.value)}
                value={speciality}
                className="input-field"
              >
                <option value="General physician">General physician</option>
                <option value="Gynecologist">Gynecologist</option>
                <option value="Dermatologist">Dermatologist</option>
                <option value="Pediatricians">Pediatricians</option>
                <option value="Neurologist">Neurologist</option>
                <option value="Gastroenterologist">Gastroenterologist</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="doc-degree"
                className="block font-semibold text-ink mb-1.5"
              >
                Education
              </label>
              <input
                id="doc-degree"
                onChange={(e) => setDegree(e.target.value)}
                value={degree}
                className="input-field"
                type="text"
                placeholder="e.g. MBBS, MD"
                required
              />
            </div>

            <div className="flex flex-col gap-2.5">
              <label
                htmlFor="doc-addr1"
                className="block font-semibold text-ink"
              >
                Clinic Address
              </label>
              <input
                id="doc-addr1"
                onChange={(e) => setAddress1(e.target.value)}
                value={address1}
                className="input-field"
                type="text"
                placeholder="Address line 1"
                required
              />
              <input
                onChange={(e) => setAddress2(e.target.value)}
                value={address2}
                className="input-field"
                type="text"
                placeholder="Address line 2"
                aria-label="Address line 2"
                required
              />
            </div>
          </div>
        </div>

        <div className="mt-5 text-sm">
          <label
            htmlFor="doc-about"
            className="block font-semibold text-ink mb-1.5"
          >
            About Doctor
          </label>
          <textarea
            id="doc-about"
            rows={4}
            onChange={(e) => setAbout(e.target.value)}
            value={about}
            className="input-field resize-y"
            placeholder="Write a concise professional bio for the doctor..."
            required
          />
        </div>

        <button type="submit" className="btn-primary mt-6 px-8 py-3">
          <LuUserPlus className="w-4 h-4" />
          <span>Add Doctor</span>
        </button>
      </div>
    </form>
  );
};

export default AddDoctor;
