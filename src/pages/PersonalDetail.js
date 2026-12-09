// client/src/pages/PersonalDetail.js
import React, { useState, useEffect, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  GraduationCap,
  Copy,
  Check,
  LogOut,
  Search,
  ArrowUpDown,
  User,
  ArrowLeft,
  ClipboardList,
  X,
  Clock
} from "lucide-react";

const API_BASE = (
  process.env.REACT_APP_API_URL ||
  (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
    ? "http://localhost:5000"
    : "https://portfolio-server-x28t.onrender.com")
).replace(/\/+$/, "");
const ONE_HOUR_MS = 60 * 60 * 1000;

function getTokenExpiry(token) {
  try {
    if (!token || typeof token !== "string") return null;
    const part = token.split(".")[1];
    if (!part) return null;
    const base64 = part.replace(/-/g, "+").replace(/_/g, "/");
    const decoded = JSON.parse(atob(base64));
    const iat = Number(decoded.iat);
    const exp = Number(decoded.exp);
    if (Number.isFinite(iat) && Number.isFinite(exp)) {
      return Math.min(exp, iat + ONE_HOUR_MS);
    }
    if (Number.isFinite(exp)) return exp;
    if (Number.isFinite(iat)) return iat + ONE_HOUR_MS;
    return null;
  } catch {
    return null;
  }
}

function formatCountdown(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const mm = String(mins).padStart(2, "0");
  const ss = String(secs).padStart(2, "0");
  return hrs > 0 ? `${hrs}:${mm}:${ss}` : `${mm}:${ss}`;
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

const PersonalDetail = () => {
  const [vaultData, setVaultData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [copiedId, setCopiedId] = useState(null);
  const [toastText, setToastText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [newestFirst, setNewestFirst] = useState(false);
  const [expiresAt, setExpiresAt] = useState(() => {
    const saved = Number(sessionStorage.getItem("vault_expires_at"));
    return Number.isFinite(saved) && saved > Date.now() ? saved : null;
  });
  const [remainingMs, setRemainingMs] = useState(() => {
    const saved = Number(sessionStorage.getItem("vault_expires_at"));
    return Number.isFinite(saved) && saved > Date.now() ? saved - Date.now() : ONE_HOUR_MS;
  });
  const navigate = useNavigate();

  const handleLogout = useCallback(
    (expired = false) => {
      sessionStorage.removeItem("vault_token");
      sessionStorage.removeItem("vault_expires_at");
      navigate("/personal-login", {
        replace: true,
        state: expired ? { expired: true } : undefined
      });
    },
    [navigate]
  );

  // Live 1-hour security countdown & auto-logout when timer reaches 0
  useEffect(() => {
    if (!expiresAt) return;

    const tick = () => {
      const diff = expiresAt - Date.now();
      if (diff <= 0) {
        setRemainingMs(0);
        handleLogout(true);
        return;
      }
      setRemainingMs(diff);
    };

    tick();
    const intervalId = setInterval(tick, 1000);
    return () => clearInterval(intervalId);
  }, [expiresAt, handleLogout]);

  useEffect(() => {
    const token = sessionStorage.getItem("vault_token");
    if (!token) {
      navigate("/personal-login", { replace: true });
      return;
    }

    let cancelled = false;
    fetch(`${API_BASE}/api/personal-detail`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(async (res) => {
        if (res.status === 401) {
          sessionStorage.removeItem("vault_token");
          sessionStorage.removeItem("vault_expires_at");
          if (!cancelled) {
            navigate("/personal-login", { replace: true, state: { expired: true } });
          }
          return null;
        }
        const json = await res.json();
        if (!res.ok || !json.ok) {
          throw new Error(json.error || "Failed to load personal details.");
        }
        return json;
      })
      .then((json) => {
        if (!cancelled && json && json.data) {
          const serverExp = Number(json.expiresAt);
          const tokenExp = getTokenExpiry(token);
          const savedExp = Number(sessionStorage.getItem("vault_expires_at"));

          let exp;
          if (Number.isFinite(serverExp) && serverExp > 0) {
            exp = tokenExp ? Math.min(serverExp, tokenExp) : serverExp;
          } else if (tokenExp) {
            exp = tokenExp;
          } else if (Number.isFinite(savedExp) && savedExp > 0) {
            exp = savedExp;
          } else {
            exp = Date.now() + ONE_HOUR_MS;
          }

          if (exp <= Date.now()) {
            handleLogout(true);
            return;
          }

          sessionStorage.setItem("vault_expires_at", String(exp));
          setExpiresAt(exp);
          setRemainingMs(Math.max(0, exp - Date.now()));
          setVaultData(json.data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setFetchError(err.message || "Unable to connect to backend server.");
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [navigate, handleLogout]);

  const handleCopy = async (id, label, value) => {
    try {
      await copyTextToClipboard(value);
      setCopiedId(id);
      setToastText(`Copied ${label}`);
      setTimeout(() => {
        setCopiedId((cur) => (cur === id ? null : cur));
      }, 1800);
      setTimeout(() => {
        setToastText((cur) => (cur === `Copied ${label}` ? "" : cur));
      }, 2400);
    } catch {
      setToastText("Copy failed — please copy manually.");
    }
  };

  const handleCopyBlock = (edu) => {
    const formatted = [
      edu.title,
      ...edu.fields.map((f) => `${f.label}: ${f.value}`)
    ].join("\n");
    handleCopy(`block-${edu.id}`, `${edu.level} Summary`, formatted);
  };

  const handleCopyAllEducation = () => {
    if (!vaultData) return;
    const ordered = newestFirst
      ? [...vaultData.education].reverse()
      : vaultData.education;
    const formatted = ordered
      .map((edu) =>
        [edu.title, ...edu.fields.map((f) => `${f.label}: ${f.value}`)].join("\n")
      )
      .join("\n\n");
    handleCopy("all-edu", "All Education Details", formatted);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FBF6EF] text-[#0D0D0C] font-interTight flex items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-[#0D0D0C]/65">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F2772F] animate-pulse" />
          <span>Unlocking private career vault...</span>
        </div>
      </div>
    );
  }

  if (fetchError) {
    return (
      <div className="min-h-screen bg-[#FBF6EF] text-[#0D0D0C] font-interTight flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white border border-[#0D0D0C]/10 rounded-3xl p-8 text-center space-y-4 shadow-card-soft">
          <h1 className="text-xl font-semibold">Connection Error</h1>
          <p className="text-sm text-[#0D0D0C]/65">{fetchError}</p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-full bg-[#0D0D0C] text-[#FBF6EF] text-xs font-semibold"
            >
              Retry
            </button>
            <button
              onClick={() => handleLogout(false)}
              className="px-5 py-2.5 rounded-full bg-[#F4F2ED] text-[#0D0D0C] text-xs font-medium border border-[#0D0D0C]/10"
            >
              Sign In Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!vaultData) {
    return null;
  }

  const query = searchQuery.trim().toLowerCase();

  const orderedEducation = newestFirst
    ? [...vaultData.education].reverse()
    : vaultData.education;

  const filteredEducation = orderedEducation
    .map((edu) => {
      if (!query) return edu;
      const matchesCard =
        edu.title.toLowerCase().includes(query) ||
        edu.level.toLowerCase().includes(query) ||
        edu.shortTag.toLowerCase().includes(query);
      if (matchesCard) return edu;
      const matchedFields = edu.fields.filter(
        (f) =>
          f.label.toLowerCase().includes(query) ||
          f.value.toLowerCase().includes(query)
      );
      return matchedFields.length > 0 ? { ...edu, fields: matchedFields } : null;
    })
    .filter(Boolean);

  const filteredContacts = (vaultData.quickContact || []).filter(
    (c) =>
      !query ||
      c.label.toLowerCase().includes(query) ||
      c.value.toLowerCase().includes(query)
  );

  return (
    <div className="min-h-screen bg-[#FBF6EF] text-[#0D0D0C] font-interTight relative selection:bg-[#F9CBA9] selection:text-[#0D0D0C]">
      {/* Soft top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-72 bg-gradient-to-b from-[#F8DCC7]/40 via-[#DFE9D4]/25 to-transparent blur-3xl pointer-events-none" />

      {/* Top Sticky Private Utility Bar */}
      <header className="sticky top-0 z-30 bg-[#FBF6EF]/90 backdrop-blur-xl border-b border-[#0D0D0C]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to="/home"
              className="p-2 rounded-full bg-white border border-[#0D0D0C]/10 text-[#0D0D0C]/70 hover:text-[#0D0D0C] hover:bg-[#F4F2ED] transition-colors"
              title="Back to Portfolio"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold">
                  <ShieldCheck className="w-3 h-3" />
                  Private Vault
                </span>
                <span className="text-xs text-[#0D0D0C]/45 hidden sm:inline">
                  Owner: {vaultData.owner}
                </span>
              </div>
              <h1 className="text-lg sm:text-xl font-semibold tracking-tight text-[#0D0D0C]">
                Career Portal Quick-Copy Details
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Live 1-Hour Auto-Logout Countdown Pill */}
            <div
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs font-mono font-semibold shadow-sm transition-colors ${
                remainingMs <= 60 * 1000
                  ? "bg-red-50 text-red-700 border-red-200 animate-pulse"
                  : remainingMs <= 5 * 60 * 1000
                  ? "bg-amber-50 text-amber-800 border-amber-300"
                  : "bg-white text-[#0D0D0C] border-[#0D0D0C]/12"
              }`}
              title="Automatic security logout countdown (1 hour max session)"
              aria-live="polite"
            >
              <Clock
                className={`w-3.5 h-3.5 ${
                  remainingMs <= 60 * 1000
                    ? "text-red-600"
                    : remainingMs <= 5 * 60 * 1000
                    ? "text-amber-600"
                    : "text-[#F2772F]"
                }`}
              />
              <span className="font-interTight font-medium text-[11px] opacity-70 hidden sm:inline">
                Auto-lock:
              </span>
              <span>{formatCountdown(remainingMs)}</span>
            </div>

            <button
              onClick={handleCopyAllEducation}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#F4F2ED] text-[#0D0D0C] border border-[#0D0D0C]/12 text-xs font-medium shadow-sm transition-all"
            >
              {copiedId === "all-edu" ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700 font-semibold">Copied All!</span>
                </>
              ) : (
                <>
                  <ClipboardList className="w-3.5 h-3.5 text-[#F2772F]" />
                  <span>Copy All Education</span>
                </>
              )}
            </button>

            <button
              onClick={() => handleLogout(false)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0D0D0C] hover:bg-[#252523] text-[#FBF6EF] text-xs font-semibold shadow-sm transition-all"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Lock &amp; Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10 relative z-10">
        {/* Search & Order Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#0D0D0C]/40 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter fields (e.g. MPBSE, Raisoni, CGPA, 12th, MCA)..."
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white border border-[#0D0D0C]/10 text-sm text-[#0D0D0C] placeholder:text-[#0D0D0C]/40 focus:outline-none focus:border-[#F2772F] shadow-sm transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#0D0D0C]/40 hover:text-[#0D0D0C]"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            onClick={() => setNewestFirst((prev) => !prev)}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-white hover:bg-[#F4F2ED] border border-[#0D0D0C]/10 text-xs font-medium text-[#0D0D0C] shadow-sm transition-colors"
          >
            <ArrowUpDown className="w-3.5 h-3.5 text-[#F2772F]" />
            <span>Order: {newestFirst ? "MCA → 10th (Newest First)" : "10th → MCA (Chronological)"}</span>
          </button>
        </div>

        {/* Education Records Section */}
        <section className="space-y-6">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="w-5 h-5 text-[#F2772F]" />
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
              Education Details (10th to MCA)
            </h2>
          </div>

          {filteredEducation.length === 0 ? (
            <div className="p-8 rounded-3xl bg-white border border-[#0D0D0C]/10 text-center text-sm text-[#0D0D0C]/55">
              No education fields matched &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredEducation.map((edu, idx) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="bg-white border border-[#0D0D0C]/10 rounded-3xl p-6 shadow-card-soft hover:shadow-vela-hover transition-shadow flex flex-col justify-between space-y-5"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#0D0D0C]/08">
                    <div className="space-y-1.5">
                      <span
                        className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold text-white"
                        style={{ backgroundColor: edu.badgeColor || "#0D0D0C" }}
                      >
                        {edu.shortTag}
                      </span>
                      <h3 className="text-lg font-semibold tracking-tight text-[#0D0D0C]">
                        {edu.title}
                      </h3>
                    </div>

                    <button
                      onClick={() => handleCopyBlock(edu)}
                      className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F4F2ED] hover:bg-[#0D0D0C] text-[#0D0D0C] hover:text-[#FBF6EF] border border-[#0D0D0C]/08 text-[11px] font-medium transition-colors"
                      title={`Copy all ${edu.level} fields`}
                    >
                      {copiedId === `block-${edu.id}` ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Card</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Individual Copyable Fields */}
                  <div className="space-y-2.5">
                    {edu.fields.map((field) => {
                      const fieldUid = `${edu.id}-${field.key}`;
                      const isCopied = copiedId === fieldUid;
                      return (
                        <div
                          key={fieldUid}
                          onClick={() => handleCopy(fieldUid, `${edu.level} ${field.label}`, field.value)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              handleCopy(fieldUid, `${edu.level} ${field.label}`, field.value);
                            }
                          }}
                          className={`group flex items-center justify-between gap-3 p-3.5 rounded-2xl border transition-all cursor-pointer ${
                            isCopied
                              ? "bg-emerald-50 border-emerald-300"
                              : "bg-[#FBF6EF]/70 hover:bg-[#F4F2ED] border-[#0D0D0C]/08 hover:border-[#F2772F]/40"
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#0D0D0C]/45 mb-0.5">
                              {field.label}
                            </div>
                            <div className="text-sm font-medium text-[#0D0D0C] break-words leading-snug">
                              {field.value}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCopy(fieldUid, `${edu.level} ${field.label}`, field.value);
                            }}
                            className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                              isCopied
                                ? "bg-emerald-600 text-white shadow-sm"
                                : "bg-white text-[#0D0D0C] border border-[#0D0D0C]/12 group-hover:bg-[#0D0D0C] group-hover:text-[#FBF6EF]"
                            }`}
                            aria-label={`Copy ${field.label}`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* Quick Contact & Links Section for Career Portals */}
        {filteredContacts.length > 0 && (
          <section className="space-y-5 pt-2">
            <div className="flex items-center gap-2.5">
              <User className="w-5 h-5 text-[#F2772F]" />
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
                Quick Contact &amp; Profile Links
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredContacts.map((item) => {
                const uid = `contact-${item.id}`;
                const isCopied = copiedId === uid;
                return (
                  <div
                    key={uid}
                    onClick={() => handleCopy(uid, item.label, item.value)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleCopy(uid, item.label, item.value);
                      }
                    }}
                    className={`group flex items-center justify-between gap-3 p-4 rounded-2xl border transition-all cursor-pointer shadow-sm ${
                      isCopied
                        ? "bg-emerald-50 border-emerald-300"
                        : "bg-white hover:bg-[#F4F2ED] border-[#0D0D0C]/10 hover:border-[#F2772F]/40"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#0D0D0C]/45 mb-0.5">
                        {item.label}
                      </div>
                      <div className="text-xs sm:text-sm font-medium text-[#0D0D0C] truncate">
                        {item.value}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopy(uid, item.label, item.value);
                      }}
                      className={`shrink-0 p-2 rounded-xl transition-all ${
                        isCopied
                          ? "bg-emerald-600 text-white"
                          : "bg-[#F4F2ED] text-[#0D0D0C] group-hover:bg-[#0D0D0C] group-hover:text-[#FBF6EF]"
                      }`}
                      aria-label={`Copy ${item.label}`}
                    >
                      {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>

      {/* Floating Copy Toast */}
      <AnimatePresence>
        {toastText && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-[#0D0D0C] text-[#FBF6EF] text-xs sm:text-sm font-medium shadow-2xl flex items-center gap-2.5 border border-white/10"
          >
            <span className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center">
              <Check className="w-3 h-3" />
            </span>
            <span>{toastText}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PersonalDetail;
