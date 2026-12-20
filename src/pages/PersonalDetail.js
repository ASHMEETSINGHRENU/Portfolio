// client/src/pages/PersonalDetail.js
import React, { useState, useEffect, useCallback, useMemo } from "react";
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
  Clock,
  FileText,
  Download,
  Eye,
  FolderLock,
  Loader2,
  RefreshCw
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
  const [documents, setDocuments] = useState([]);
  const [docsLoading, setDocsLoading] = useState(true);
  const [docsError, setDocsError] = useState("");
  const [activeDocAction, setActiveDocAction] = useState(null);
  const [docCategory, setDocCategory] = useState("All");
  const [activeSectionTab, setActiveSectionTab] = useState("all"); // "all" | "details" | "documents"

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

  const showToast = useCallback((message) => {
    setToastText(message);
    setTimeout(() => {
      setToastText((cur) => (cur === message ? "" : cur));
    }, 2600);
  }, []);

  const handleLogout = useCallback(
    (expired = false) => {
      const activeToken = sessionStorage.getItem("vault_token");
      if (activeToken && !expired) {
        fetch(`${API_BASE}/api/auth/logout`, {
          method: "POST",
          headers: { Authorization: `Bearer ${activeToken}` }
        }).catch(() => {});
      }
      sessionStorage.removeItem("vault_token");
      sessionStorage.removeItem("vault_expires_at");
      navigate("/personal-login", {
        replace: true,
        state: expired ? { expired: true } : undefined
      });
    },
    [navigate]
  );

  const loadDocuments = useCallback(
    async (token) => {
      setDocsLoading(true);
      setDocsError("");
      try {
        const res = await fetch(`${API_BASE}/api/documents`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.status === 401) {
          handleLogout(true);
          return;
        }
        const json = await res.json();
        if (!res.ok || !json.ok) {
          throw new Error(json.error || "Unable to load documents.");
        }
        setDocuments(Array.isArray(json.documents) ? json.documents : []);
      } catch (err) {
        setDocsError(err.message || "Unable to reach documents service.");
      } finally {
        setDocsLoading(false);
      }
    },
    [handleLogout]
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
          loadDocuments(token);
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
  }, [navigate, handleLogout, loadDocuments]);

  const handleCopy = async (id, label, value) => {
    try {
      await copyTextToClipboard(value);
      setCopiedId(id);
      showToast(`Copied ${label}`);
      setTimeout(() => {
        setCopiedId((cur) => (cur === id ? null : cur));
      }, 1800);
    } catch {
      showToast("Copy failed — please copy manually.");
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

  // Authenticated Blob download or inline preview for protected vault documents
  const handleDocumentAction = async (doc, mode) => {
    const token = sessionStorage.getItem("vault_token");
    if (!token) {
      handleLogout(true);
      return;
    }

    const actionKey = `${mode}-${doc.filename}`;
    setActiveDocAction(actionKey);

    try {
      const qs = mode === "download" ? "?download=1" : "";
      const res = await fetch(
        `${API_BASE}/api/documents/${encodeURIComponent(doc.filename)}${qs}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.status === 401) {
        handleLogout(true);
        return;
      }

      if (!res.ok) {
        throw new Error(`Could not ${mode} ${doc.filename}.`);
      }

      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);

      if (mode === "download") {
        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = doc.filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast(`Downloaded ${doc.filename}`);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 15000);
      } else {
        window.open(blobUrl, "_blank", "noopener,noreferrer");
        showToast(`Opened ${doc.filename}`);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
      }
    } catch (err) {
      showToast(err.message || "Document action failed.");
    } finally {
      setActiveDocAction(null);
    }
  };

  const documentCategories = useMemo(() => {
    const cats = Array.from(new Set(documents.map((d) => d.category).filter(Boolean)));
    return ["All", ...cats];
  }, [documents]);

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

  const filteredDocuments = documents.filter((doc) => {
    const matchesCategory = docCategory === "All" || doc.category === docCategory;
    const matchesQuery =
      !query ||
      doc.title.toLowerCase().includes(query) ||
      doc.filename.toLowerCase().includes(query) ||
      doc.category.toLowerCase().includes(query) ||
      (doc.tag && doc.tag.toLowerCase().includes(query));
    return matchesCategory && matchesQuery;
  });

  const showDetailsSection =
    activeSectionTab === "all" || activeSectionTab === "details";
  const showDocumentsSection =
    activeSectionTab === "all" || activeSectionTab === "documents";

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
                Personal Career Vault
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

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10 relative z-10">
        {/* Two-Section Switcher & Global Search Controls */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Section Switcher Pills */}
            <div
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-[#0D0D0C]/10 shadow-sm"
              role="tablist"
              aria-label="Vault Sections"
            >
              {[
                { id: "all", label: "All Sections", count: null },
                {
                  id: "details",
                  label: "1. Career Portal Quick-Copy Details",
                  count: `${vaultData.education.length + (vaultData.quickContact?.length || 0)}`
                },
                {
                  id: "documents",
                  label: "2. Documents Vault",
                  count: docsLoading ? "…" : `${documents.length}`
                }
              ].map((tab) => {
                const isActive = activeSectionTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSectionTab(tab.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? "bg-[#0D0D0C] text-[#FBF6EF] shadow-sm"
                        : "text-[#0D0D0C]/70 hover:text-[#0D0D0C] hover:bg-[#F4F2ED]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    {tab.count !== null && (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                          isActive
                            ? "bg-white/15 text-[#FBF6EF]"
                            : "bg-[#F4F2ED] text-[#0D0D0C]/70"
                        }`}
                      >
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {showDetailsSection && (
              <button
                onClick={() => setNewestFirst((prev) => !prev)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-white hover:bg-[#F4F2ED] border border-[#0D0D0C]/10 text-xs font-medium text-[#0D0D0C] shadow-sm transition-colors"
              >
                <ArrowUpDown className="w-3.5 h-3.5 text-[#F2772F]" />
                <span>
                  Order: {newestFirst ? "MCA → 10th (Newest First)" : "10th → MCA (Chronological)"}
                </span>
              </button>
            )}
          </div>

          {/* Unified Vault Search */}
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#0D0D0C]/40 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fields or documents (e.g. MPBSE, BCA, Aadhaar, 12th, PAN)..."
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
        </div>

        {/* =================================================================
            SECTION 1: CAREER PORTAL QUICK-COPY DETAILS
        ================================================================= */}
        {showDetailsSection && (
          <section
            id="section-quick-copy"
            className="space-y-8 p-6 sm:p-8 rounded-3xl bg-white/60 border border-[#0D0D0C]/10 shadow-sm"
          >
            {/* Section 1 Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#0D0D0C]/10">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-widest text-[#F2772F]">
                  Section 01 · Click Any Field to Copy
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0D0D0C] flex items-center gap-2.5">
                  <ClipboardList className="w-6 h-6 text-[#F2772F]" />
                  <span>Career Portal Quick-Copy Details</span>
                </h2>
              </div>
              <span className="text-xs text-[#0D0D0C]/55">
                Education (10th–MCA) &amp; Verified Contact / ID Fields
              </span>
            </div>

            {/* Education Records Subsection */}
            <div className="space-y-5">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-5 h-5 text-[#F2772F]" />
                <h3 className="text-lg sm:text-xl font-semibold tracking-tight">
                  Education Details (10th to MCA)
                </h3>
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
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.04 }}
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
                          <h4 className="text-lg font-semibold tracking-tight text-[#0D0D0C]">
                            {edu.title}
                          </h4>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCopyBlock(edu)}
                          className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-all ${
                            copiedId === `block-${edu.id}`
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-[#F4F2ED] hover:bg-[#0D0D0C] text-[#0D0D0C] hover:text-[#FBF6EF] border-[#0D0D0C]/10"
                          }`}
                          title={`Copy full ${edu.level} block`}
                        >
                          {copiedId === `block-${edu.id}` ? (
                            <>
                              <Check className="w-3 h-3" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy Block</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Individual Copyable Fields */}
                      <div className="space-y-2.5 flex-1">
                        {edu.fields.map((field) => {
                          const uid = `${edu.id}-${field.key}`;
                          const isCopied = copiedId === uid;
                          return (
                            <div
                              key={uid}
                              onClick={() =>
                                handleCopy(uid, `${edu.level} ${field.label}`, field.value)
                              }
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  e.preventDefault();
                                  handleCopy(uid, `${edu.level} ${field.label}`, field.value);
                                }
                              }}
                              className={`group flex items-center justify-between gap-3 p-3.5 rounded-2xl border transition-all cursor-pointer ${
                                isCopied
                                  ? "bg-emerald-50 border-emerald-300"
                                  : "bg-[#FBF6EF]/75 hover:bg-[#F4F2ED] border-[#0D0D0C]/08 hover:border-[#F2772F]/40"
                              }`}
                            >
                              <div className="min-w-0 flex-1">
                                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#0D0D0C]/45 mb-0.5">
                                  {field.label}
                                </div>
                                <div className="text-sm font-medium text-[#0D0D0C] break-words">
                                  {field.value}
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleCopy(uid, `${edu.level} ${field.label}`, field.value);
                                }}
                                className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                                  isCopied
                                    ? "bg-emerald-600 text-white"
                                    : "bg-white text-[#0D0D0C] border border-[#0D0D0C]/10 group-hover:bg-[#0D0D0C] group-hover:text-[#FBF6EF] group-hover:border-[#0D0D0C]"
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
            </div>

            {/* Quick Contact & Profile Links Subsection */}
            {filteredContacts.length > 0 && (
              <div className="space-y-5 pt-4 border-t border-[#0D0D0C]/10">
                <div className="flex items-center gap-2.5">
                  <User className="w-5 h-5 text-[#F2772F]" />
                  <h3 className="text-lg sm:text-xl font-semibold tracking-tight">
                    Quick Contact &amp; Profile Links
                  </h3>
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
                        className={`group flex items-start justify-between gap-3 p-4 rounded-2xl border transition-all cursor-pointer shadow-sm ${
                          isCopied
                            ? "bg-emerald-50 border-emerald-300"
                            : "bg-white hover:bg-[#F4F2ED] border-[#0D0D0C]/10 hover:border-[#F2772F]/40"
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#0D0D0C]/45 mb-0.5">
                            {item.label}
                          </div>
                          <div className="text-xs sm:text-sm font-medium text-[#0D0D0C] break-words leading-snug">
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
              </div>
            )}
          </section>
        )}

        {/* =================================================================
            SECTION 2: DOCUMENTS VAULT (DEGREES, MARKSHEETS & IDS)
        ================================================================= */}
        {showDocumentsSection && (
          <section
            id="section-documents"
            className="space-y-6 p-6 sm:p-8 rounded-3xl bg-white border border-[#0D0D0C]/10 shadow-card-soft"
          >
            {/* Section 2 Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#0D0D0C]/10">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-widest text-[#0A66C2]">
                  Section 02 · Password-Protected Downloads
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0D0D0C] flex items-center gap-2.5">
                  <FolderLock className="w-6 h-6 text-[#0A66C2]" />
                  <span>Documents Vault</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#0D0D0C]/60">
                  Preview or download your verified marksheets, degrees, and identity documents on demand.
                </p>
              </div>

              {/* Category Filters + Refresh */}
              <div className="flex flex-wrap items-center gap-2">
                {documentCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setDocCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      docCategory === cat
                        ? "bg-[#0D0D0C] text-[#FBF6EF]"
                        : "bg-[#F4F2ED] text-[#0D0D0C]/70 hover:text-[#0D0D0C]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    const token = sessionStorage.getItem("vault_token");
                    if (token) loadDocuments(token);
                  }}
                  className="p-2 rounded-full bg-[#F4F2ED] hover:bg-[#E9E5DC] text-[#0D0D0C]/75 transition-colors"
                  title="Refresh document list"
                  aria-label="Refresh document list"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${docsLoading ? "animate-spin" : ""}`} />
                </button>
              </div>
            </div>

            {/* Documents Grid States */}
            {docsLoading ? (
              <div className="py-12 flex items-center justify-center gap-2.5 text-sm text-[#0D0D0C]/60">
                <Loader2 className="w-4 h-4 animate-spin text-[#0A66C2]" />
                <span>Loading encrypted documents...</span>
              </div>
            ) : docsError ? (
              <div className="p-6 rounded-2xl bg-amber-50/70 border border-amber-200 text-center space-y-3">
                <p className="text-sm font-medium text-amber-900">{docsError}</p>
                <p className="text-xs text-amber-800/80">
                  Make sure the backend server is running with the updated `/api/documents` endpoint.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const token = sessionStorage.getItem("vault_token");
                    if (token) loadDocuments(token);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0D0D0C] text-[#FBF6EF] text-xs font-semibold"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Retry</span>
                </button>
              </div>
            ) : filteredDocuments.length === 0 ? (
              <div className="p-10 rounded-2xl bg-[#FBF6EF] border border-[#0D0D0C]/08 text-center text-sm text-[#0D0D0C]/55">
                {documents.length === 0
                  ? "No documents found in server/data/documents."
                  : `No documents matched "${searchQuery || docCategory}".`}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredDocuments.map((doc, idx) => {
                  const isDownloading = activeDocAction === `download-${doc.filename}`;
                  const isPreviewing = activeDocAction === `preview-${doc.filename}`;
                  const isIdentity = doc.category === "Identity";

                  return (
                    <motion.div
                      key={doc.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: idx * 0.04 }}
                      className="p-5 rounded-2xl bg-[#FBF6EF]/75 border border-[#0D0D0C]/10 hover:border-[#0A66C2]/40 transition-all flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3">
                        {/* Top Icon + Category Pill */}
                        <div className="flex items-start justify-between gap-2">
                          <div
                            className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                              isIdentity
                                ? "bg-amber-100 text-amber-800"
                                : "bg-[#EDF3F8] text-[#0A66C2]"
                            }`}
                          >
                            <FileText className="w-5 h-5" />
                          </div>

                          <div className="flex items-center gap-1.5">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold ${
                                isIdentity
                                  ? "bg-amber-100/80 text-amber-900"
                                  : "bg-[#EDF3F8] text-[#0A66C2]"
                              }`}
                            >
                              {doc.category}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-white border border-[#0D0D0C]/10 text-[10px] font-mono font-semibold text-[#0D0D0C]/70">
                              {doc.ext}
                            </span>
                          </div>
                        </div>

                        {/* Title + Metadata */}
                        <div>
                          <h3 className="text-base font-semibold text-[#0D0D0C] leading-snug">
                            {doc.title}
                          </h3>
                          <p className="text-xs text-[#0D0D0C]/55 mt-1">
                            {doc.tag} · {doc.sizeLabel}
                          </p>
                          <p className="text-[11px] font-mono text-[#0D0D0C]/45 mt-0.5 truncate">
                            {doc.filename}
                          </p>
                        </div>
                      </div>

                      {/* Preview + Download Actions */}
                      <div className="flex items-center gap-2 pt-3 border-t border-[#0D0D0C]/08">
                        <button
                          type="button"
                          disabled={Boolean(activeDocAction)}
                          onClick={() => handleDocumentAction(doc, "preview")}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white hover:bg-[#F4F2ED] text-[#0D0D0C] border border-[#0D0D0C]/12 text-xs font-semibold transition-colors disabled:opacity-60"
                        >
                          {isPreviewing ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Eye className="w-3.5 h-3.5 text-[#0A66C2]" />
                          )}
                          <span>Preview</span>
                        </button>

                        <button
                          type="button"
                          disabled={Boolean(activeDocAction)}
                          onClick={() => handleDocumentAction(doc, "download")}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#0D0D0C] hover:bg-[#252523] text-[#FBF6EF] text-xs font-semibold transition-colors shadow-sm disabled:opacity-60"
                        >
                          {isDownloading ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Download className="w-3.5 h-3.5" />
                          )}
                          <span>{isDownloading ? "Saving…" : "Download"}</span>
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Floating Copy / Download Toast */}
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
