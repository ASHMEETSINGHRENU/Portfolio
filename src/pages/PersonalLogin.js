// client/src/pages/PersonalLogin.js
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, Eye, EyeOff, ArrowRight, ArrowLeft, ShieldCheck, AlertCircle, Clock } from "lucide-react";

const API_BASE = (
  process.env.REACT_APP_API_URL ||
  (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
    ? "http://localhost:5000"
    : "https://portfolio-server-x28t.onrender.com")
).replace(/\/+$/, "");

const PersonalLogin = () => {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const sessionExpired = Boolean(location.state?.expired);

  // If already authenticated in this session, redirect directly to /personal-detail
  useEffect(() => {
    const token = sessionStorage.getItem("vault_token");
    if (!token) {
      setCheckingSession(false);
      return;
    }

    fetch(`${API_BASE}/api/auth/verify`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => {
        if (res.ok) {
          navigate("/personal-detail", { replace: true });
        } else {
          sessionStorage.removeItem("vault_token");
          sessionStorage.removeItem("vault_expires_at");
          setCheckingSession(false);
        }
      })
      .catch(() => {
        setCheckingSession(false);
      });
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!password.trim()) {
      setError("Please enter your vault password.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password })
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.ok || !data.token) {
        setError(data.error || "Invalid password. Access denied.");
        setLoading(false);
        return;
      }

      sessionStorage.setItem("vault_token", data.token);
      const exp = Number(data.expiresAt) || Date.now() + 60 * 60 * 1000;
      sessionStorage.setItem("vault_expires_at", String(exp));
      navigate("/personal-detail", { replace: true });
    } catch {
      setError(
        "Unable to reach authentication server. If deployed on Render free tier, wait 20–30 seconds for the server to wake up and try again."
      );
      setLoading(false);
    }
  };

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-[#FBF6EF] text-[#0D0D0C] font-interTight flex items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-[#0D0D0C]/60">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F2772F] animate-pulse" />
          <span>Verifying private session...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBF6EF] text-[#0D0D0C] font-interTight flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden selection:bg-[#F9CBA9] selection:text-[#0D0D0C]">
      {/* Vela pastel ambience */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] bg-gradient-to-tr from-[#F8DCC7]/45 via-[#F4EBC6]/35 to-[#DFE9D4]/45 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Back link */}
        <div className="mb-6">
          <Link
            to="/home"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#0D0D0C]/60 hover:text-[#0D0D0C] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portfolio</span>
          </Link>
        </div>

        {/* Auth Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white border border-[#0D0D0C]/10 rounded-3xl p-8 sm:p-10 shadow-vela space-y-7"
        >
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-[#0D0D0C] text-[#FBF6EF] flex items-center justify-center shadow-md">
              <Lock className="w-6 h-6 text-[#F9CBA9]" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F2ED] border border-[#0D0D0C]/08 text-[11px] font-medium text-[#F2772F]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Owner-Only Private Access</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0D0D0C]">
              Personal Detail Vault
            </h1>
            <p className="text-xs sm:text-sm text-[#0D0D0C]/60 leading-relaxed">
              Enter your private password to unlock your education &amp; career form clipboard.
            </p>
          </div>

          {/* Session expired notice */}
          {sessionExpired && !error && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-xs leading-relaxed"
            >
              <Clock className="w-4 h-4 shrink-0 mt-0.5 text-[#F2772F]" />
              <span>Your 1-hour private session expired and was automatically locked for security. Please sign in again.</span>
            </motion.div>
          )}

          {/* Error alert */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs leading-relaxed"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label
                htmlFor="vault-password"
                className="block text-xs font-semibold uppercase tracking-wider text-[#0D0D0C]/55"
              >
                Vault Password
              </label>
              <div className="relative">
                <input
                  id="vault-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter private password"
                  autoComplete="current-password"
                  autoFocus
                  className="w-full px-4 py-3.5 pr-12 rounded-2xl bg-[#F4F2ED] border border-[#0D0D0C]/12 text-sm text-[#0D0D0C] placeholder:text-[#0D0D0C]/35 focus:outline-none focus:border-[#F2772F] focus:bg-white transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#0D0D0C]/45 hover:text-[#0D0D0C] transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#0D0D0C] hover:bg-[#222220] disabled:opacity-60 text-[#FBF6EF] text-sm font-semibold shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span>{loading ? "Authenticating..." : "Unlock Personal Details"}</span>
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          <p className="text-[11px] text-center text-[#0D0D0C]/45 pt-2 border-t border-[#0D0D0C]/08">
            Protected by server-side authentication · Auto-locks after 1 hour
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default PersonalLogin;
