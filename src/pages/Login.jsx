import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { LuHeartPulse, LuShieldCheck } from "react-icons/lu";
import { AdminContext } from "../context/AdminContext";
import { DoctorContext } from "../context/DoctorContext";

const Login = () => {
  const [state, setState] = useState("Admin");
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { setAToken, backendUrl, aToken } = useContext(AdminContext);
  const { dToken, setDToken } = useContext(DoctorContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (state === "Admin") {
        const { data } = await axios.post(backendUrl + "/api/admin/login", {
          email,
          password,
        });
        if (data.success) {
          localStorage.setItem("aToken", data.token);
          setAToken(data.token);
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(backendUrl + "/api/doctor/login", {
          email,
          password,
        });

        if (data.success) {
          localStorage.setItem("dToken", data.token);
          setDToken(data.token);
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (aToken || dToken) {
      navigate("/");
    }
  }, [aToken, dToken, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-surface">
      <form
        onSubmit={onSubmitHandler}
        className="w-full max-w-md card-surface p-7 sm:p-9 shadow-sm"
      >
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-dark to-primary text-white flex items-center justify-center shadow-xs">
              <LuHeartPulse className="w-5 h-5" />
            </span>
            <span className="font-heading text-xl font-extrabold tracking-tight text-ink">
              Docora
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-light px-3 py-1 text-xs font-semibold text-primary-dark">
            <LuShieldCheck className="w-3.5 h-3.5 text-primary" />
            <span>Staff Portal</span>
          </span>
        </div>

        {/* Role Switcher */}
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-surface border border-border mb-6">
          {["Admin", "Doctor"].map((role) => {
            const active = state === role;
            return (
              <button
                key={role}
                type="button"
                onClick={() => setState(role)}
                className={`py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? "bg-primary text-white shadow-xs"
                    : "text-muted hover:text-ink"
                }`}
              >
                {role} Login
              </button>
            );
          })}
        </div>

        <h1 className="text-2xl font-bold text-ink">
          <span className="text-primary-dark">{state}</span> Login
        </h1>
        <p className="mt-1 text-sm text-muted">
          Sign in to access your Docora {state.toLowerCase()} dashboard.
        </p>

        <div className="mt-6 flex flex-col gap-4 text-sm">
          <div>
            <label
              htmlFor="staff-email"
              className="block font-semibold text-ink mb-1.5"
            >
              Email
            </label>
            <input
              id="staff-email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className="input-field"
              type="email"
              placeholder="name@docora.com"
              required
            />
          </div>

          <div>
            <label
              htmlFor="staff-password"
              className="block font-semibold text-ink mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="staff-password"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                className="input-field pr-11"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide Password" : "Show Password"}
                title={showPassword ? "Hide Password" : "Show Password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-primary transition-colors"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <button type="submit" className="btn-primary w-full py-3 mt-2 text-sm">
            Login as {state}
          </button>
        </div>

        <div className="mt-6 pt-5 border-t border-border text-center text-sm text-muted">
          {state === "Admin" ? (
            <p>
              Doctor Login?{" "}
              <button
                type="button"
                className="font-semibold text-primary-dark hover:text-primary underline underline-offset-4"
                onClick={() => setState("Doctor")}
              >
                Click here
              </button>
            </p>
          ) : (
            <p>
              Admin Login?{" "}
              <button
                type="button"
                className="font-semibold text-primary-dark hover:text-primary underline underline-offset-4"
                onClick={() => setState("Admin")}
              >
                Click here
              </button>
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default Login;
