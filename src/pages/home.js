// client/src/pages/home.js
import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Typewriter from "typewriter-effect";
import {
  BadgeCheck,
  MapPin,
  Briefcase,
  GraduationCap,
  Globe,
  Award,
  ExternalLink,
  Download,
  Mail,
  Phone,
  Github,
  Linkedin,
  Copy,
  Check,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Layers,
  Cpu,
  ThumbsUp,
  Eye,
  X,
  Share2,
  FileText,
  Building2,
  ShieldCheck,
  ArrowUpRight,
  CheckCircle2
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import ProjectModal from "../components/ProjectModal";
import CertificateModal from "../components/CertificateModal";
import {
  personalInfo,
  industryProjects,
  projects,
  experienceHistory,
  educationHistory,
  skillCategories,
  certificatesData,
  coreValues
} from "../data/portfolioData";

const profilePhoto = require("../assets/profile/profile.jpg-Photoroom.png");
const resumePreview = require("../photos/resume.png");

const SECTION_LINKS = [
  { id: "profile", label: "Profile Overview" },
  { id: "about", label: "About" },
  { id: "featured", label: "Featured Work" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "skills", label: "Skills & Stack" }
];

const Home = () => {
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [activeSection, setActiveSection] = useState("profile");
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const [featuredTab, setFeaturedTab] = useState("commercial");
  const [activeSkillCategory, setActiveSkillCategory] = useState("frontend");
  const [endorsedSkills, setEndorsedSkills] = useState({});
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [showContactModal, setShowContactModal] = useState(false);
  const [copiedField, setCopiedField] = useState("");
  const [showAllSidebarSites, setShowAllSidebarSites] = useState(false);

  // Combine featured certificates for preview + modal browsing
  const previewCertificates = useMemo(
    () => [
      certificatesData.global[0],
      certificatesData.global[1],
      certificatesData.global[2],
      certificatesData.professional[1]
    ],
    []
  );

  // Scroll listener for LinkedIn-style sticky mini profile bar + active section spy
  useEffect(() => {
    const onScroll = () => {
      setShowStickyBar(window.scrollY > 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers = [];
    SECTION_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Close Contact Modal on Escape
  useEffect(() => {
    if (!showContactModal) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setShowContactModal(false);
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "unset";
    };
  }, [showContactModal]);

  const handleCopy = (value, label) => {
    navigator.clipboard.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(""), 2200);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const toggleEndorse = (skillName) => {
    setEndorsedSkills((prev) => ({
      ...prev,
      [skillName]: !prev[skillName]
    }));
  };

  const visibleSkillCategories =
    activeSkillCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeSkillCategory);

  const statIcons = {
    Globe,
    Briefcase,
    Award,
    GraduationCap
  };

  return (
    <div className="min-h-screen bg-[#F4F2EE] text-[#191919] font-interTight flex flex-col">
      <Navbar />

      {/* Scroll-Activated LinkedIn-Style Sticky Profile Toolbar */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: -64, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -64, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed top-[60px] left-0 right-0 z-30 bg-white/95 backdrop-blur-xl border-b border-[#191919]/10 shadow-sm"
          >
            <div className="max-w-[1180px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => scrollToSection("profile")}
                className="flex items-center gap-3 text-left min-w-0"
              >
                <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-[#057642] bg-[#EDF3F8] shrink-0">
                  <img
                    src={profilePhoto}
                    alt={personalInfo.fullName}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-sm text-[#191919] truncate">
                      {personalInfo.fullName}
                    </span>
                    <BadgeCheck className="w-4 h-4 text-[#0A66C2] shrink-0" />
                  </div>
                  <p className="text-[11px] text-[#5E5E5E] truncate max-w-md hidden sm:block">
                    {personalInfo.headline}
                  </p>
                </div>
              </button>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowContactModal(true)}
                  className="px-4 py-1.5 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-semibold transition-colors"
                >
                  Contact
                </button>
                <a
                  href={personalInfo.resumePdf}
                  download="Ashmeet_Singh_Renu_Resume.pdf"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#0A66C2] text-[#0A66C2] hover:bg-[#EDF3F8] text-xs font-semibold transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Resume</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Two-Column LinkedIn-Inspired Layout */}
      <main className="flex-grow pt-[84px] pb-16 px-4 sm:px-6">
        <div className="max-w-[1180px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* ==============================================================
              LEFT MAIN COLUMN (~68% — 8/12)
          ============================================================== */}
          <div className="lg:col-span-8 space-y-5">
            {/* 1. HERO PROFILE CARD */}
            <motion.section
              id="profile"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="li-card overflow-hidden scroll-mt-24"
            >
              {/* Custom Executive Banner */}
              <div className="relative h-44 sm:h-56 bg-gradient-to-br from-[#0B172A] via-[#102A4C] to-[#0A66C2] overflow-hidden">
                <div className="absolute inset-0 li-banner-grid opacity-80" />
                {/* Soft architectural glow */}
                <div className="absolute -top-20 -right-16 w-72 h-72 rounded-full bg-[#378FE9]/25 blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 left-1/3 w-72 h-72 rounded-full bg-[#057642]/20 blur-3xl pointer-events-none" />

                {/* Top-right banner status pill */}
                <div className="absolute top-4 right-4 sm:top-5 sm:right-6 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] font-semibold text-white">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] animate-pulse" />
                    Available · 2026
                  </span>
                </div>

                {/* Banner Editorial Typography (Right-aligned on desktop so avatar never collides) */}
                <div className="absolute inset-0 flex flex-col justify-center items-end text-right px-6 sm:px-10 pt-2">
                  <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-200/80 mb-1.5">
                    Executive Engineering Portfolio
                  </span>
                  <h2 className="text-xl sm:text-3xl md:text-[34px] font-bold tracking-tight text-white leading-tight">
                    Ashmeet Singh Renu
                  </h2>
                  <p className="text-xs sm:text-sm font-medium text-sky-100/90 mt-1">
                    Full-Stack Software Engineer · MERN, TypeScript &amp; Cloud Systems
                  </p>
                  <div className="hidden sm:flex items-center gap-2 mt-3.5">
                    {["React.js", "Node.js", "TypeScript", "MongoDB"].map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md bg-white/10 border border-white/15 text-[11px] font-medium text-white/90 backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Profile Header Body */}
              <div className="px-5 sm:px-7 pb-6">
                {/* Overlapping Avatar + Right Action / Share Strip */}
                <div className="flex items-end justify-between -mt-16 sm:-mt-20 mb-4 relative z-10">
                  <div className="relative group">
                    <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full p-1 bg-white shadow-lg ring-4 ring-[#057642]/90">
                      <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-[#EDF3F8] to-[#DCE7F3]">
                        <img
                          src={profilePhoto}
                          alt={personalInfo.fullName}
                          className="w-full h-full object-cover object-top scale-105 group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                    </div>
                    <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#057642] text-white text-[10px] font-bold tracking-wider uppercase shadow-md border-2 border-white whitespace-nowrap">
                      #OPENTOWORK
                    </span>
                  </div>

                  {/* Quick Share / External LinkedIn Icon */}
                  <div className="flex items-center gap-2 pb-1">
                    <button
                      type="button"
                      onClick={() => handleCopy(window.location.href, "profileUrl")}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#191919]/15 hover:bg-[#F4F2EE] text-xs font-semibold text-[#5E5E5E] hover:text-[#191919] transition-colors"
                      aria-label="Copy portfolio link"
                    >
                      {copiedField === "profileUrl" ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#057642]" />
                          <span className="text-[#057642]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Share</span>
                        </>
                      )}
                    </button>
                    <a
                      href={personalInfo.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full border border-[#191919]/15 hover:bg-[#EDF3F8] hover:border-[#0A66C2]/40 text-[#0A66C2] transition-colors"
                      aria-label="Open LinkedIn Profile"
                      title="View LinkedIn Profile"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Identity Two-Column Row (Left: Name/Headline, Right: Current Company & University) */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                  <div className="md:col-span-8 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#191919] leading-tight">
                        {personalInfo.fullName}
                      </h1>
                      <span
                        title="Verified Full-Stack Engineer"
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EDF3F8] text-[#0A66C2] text-[11px] font-semibold"
                      >
                        <BadgeCheck className="w-3.5 h-3.5" />
                        <span>Verified</span>
                      </span>
                      <span className="text-xs font-medium text-[#5E5E5E]">
                        ({personalInfo.pronouns})
                      </span>
                    </div>

                    <p className="text-sm sm:text-[15.5px] text-[#191919]/90 leading-snug font-medium">
                      {personalInfo.headline}
                    </p>

                    {/* Subtle Dynamic Specialty Typewriter Line */}
                    <div className="flex items-center gap-1.5 text-xs sm:text-[13px] text-[#5E5E5E] pt-0.5">
                      <span>Building</span>
                      <span className="font-semibold text-[#0A66C2]">
                        <Typewriter
                          options={{
                            strings: [
                              "Production MERN Applications",
                              "High-Conversion Commercial Platforms",
                              "Scalable REST & JWT Architectures",
                              "Razorpay E-Commerce Workflows",
                              "Modern React & TypeScript UIs"
                            ],
                            autoStart: true,
                            loop: true,
                            delay: 42,
                            deleteSpeed: 24
                          }}
                        />
                      </span>
                    </div>

                    {/* Location & Contact Info */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-[13px] text-[#5E5E5E] pt-1">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#5E5E5E]" />
                        {personalInfo.location}
                      </span>
                      <span>·</span>
                      <button
                        type="button"
                        onClick={() => setShowContactModal(true)}
                        className="font-semibold text-[#0A66C2] hover:underline"
                      >
                        Contact info
                      </button>
                    </div>

                    {/* Connections / Followers / Live Work Proof */}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-[13px] pt-0.5">
                      <a
                        href={personalInfo.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#0A66C2] hover:underline"
                      >
                        {personalInfo.connections} connections
                      </a>
                      <span className="text-[#5E5E5E]">·</span>
                      <span className="font-semibold text-[#191919]">
                        {personalInfo.followers}{" "}
                        <span className="font-normal text-[#5E5E5E]">followers</span>
                      </span>
                      <span className="text-[#5E5E5E]">·</span>
                      <button
                        type="button"
                        onClick={() => scrollToSection("featured")}
                        className="font-semibold text-[#057642] hover:underline"
                      >
                        {industryProjects.length}+ live production deployments
                      </button>
                    </div>
                  </div>

                  {/* Right-side Current Affiliations (Classic LinkedIn Detail) */}
                  <div className="md:col-span-4 space-y-2.5 md:pt-1">
                    <button
                      type="button"
                      onClick={() => scrollToSection("experience")}
                      className="w-full flex items-center gap-2.5 text-left group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#0A66C2]/10 border border-[#0A66C2]/20 flex items-center justify-center text-[11px] font-bold text-[#0A66C2] shrink-0">
                        DB
                      </div>
                      <span className="text-xs font-semibold text-[#191919] group-hover:text-[#0A66C2] group-hover:underline leading-snug">
                        Digital Buddies Agency &amp; Institute
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToSection("education")}
                      className="w-full flex items-center gap-2.5 text-left group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#191919]/06 border border-[#191919]/10 flex items-center justify-center text-[11px] font-bold text-[#191919] shrink-0">
                        DYP
                      </div>
                      <span className="text-xs font-semibold text-[#191919] group-hover:text-[#0A66C2] group-hover:underline leading-snug">
                        D.Y. Patil University, Pune · INTI Malaysia
                      </span>
                    </button>
                  </div>
                </div>

                {/* Primary LinkedIn-Style Action Pill Row */}
                <div className="flex flex-wrap items-center gap-2.5 mt-5">
                  <button
                    type="button"
                    onClick={() => setShowContactModal(true)}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white text-sm font-semibold transition-all shadow-sm"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Open to Hire · Contact Me</span>
                  </button>

                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full border border-[#0A66C2] text-[#0A66C2] hover:bg-[#EDF3F8] text-sm font-semibold transition-colors"
                  >
                    <Layers className="w-4 h-4" />
                    <span>Projects Blueprint</span>
                  </Link>

                  <a
                    href={personalInfo.resumePdf}
                    download="Ashmeet_Singh_Renu_Resume.pdf"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#191919]/25 text-[#191919] hover:bg-[#F4F2EE] text-sm font-semibold transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Resume PDF</span>
                  </a>
                </div>

                {/* Open-To-Work Highlight Banner (Authentic LinkedIn Card Style) */}
                <div className="mt-5 p-4 rounded-xl bg-[#EDF3F8] border border-[#0A66C2]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#191919]">
                        Open to work
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#E6F4EA] text-[#057642] font-semibold">
                        Immediate
                      </span>
                    </div>
                    <p className="text-xs text-[#191919]/85 leading-relaxed">
                      {personalInfo.openToWorkRoles.join(", ")} ·{" "}
                      <span className="text-[#5E5E5E]">{personalInfo.openToWorkLocations}</span>
                    </p>
                  </div>
                  <Link
                    to="/resume"
                    className="text-xs font-semibold text-[#0A66C2] hover:underline whitespace-nowrap inline-flex items-center gap-1"
                  >
                    <span>Show resume</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.section>

            {/* 2. IMPACT & HIGHLIGHTS CARD (LinkedIn Analytics Style) */}
            <section className="li-card p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-bold text-[#191919]">
                    Engineering Impact
                  </h2>
                  <p className="text-xs text-[#5E5E5E] flex items-center gap-1.5 mt-0.5">
                    <Globe className="w-3.5 h-3.5 text-[#0A66C2]" />
                    Verified public portfolio metrics
                  </p>
                </div>
                <Link
                  to="/projects"
                  className="text-xs font-semibold text-[#0A66C2] hover:underline inline-flex items-center gap-1"
                >
                  <span>Inspect all</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {personalInfo.stats.map((stat, idx) => {
                  const Icon = statIcons[stat.icon] || Globe;
                  return (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-[#F8F7F4] border border-[#191919]/08 hover:border-[#0A66C2]/30 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <Icon className="w-4 h-4 text-[#0A66C2]" />
                        <span className="text-xl font-bold text-[#191919]">
                          {stat.value}
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-[#191919] leading-snug">
                        {stat.label}
                      </div>
                      <div className="text-[11px] text-[#5E5E5E] mt-0.5 leading-snug">
                        {stat.sublabel}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 3. ABOUT CARD */}
            <section id="about" className="li-card p-5 sm:p-6 scroll-mt-24">
              <h2 className="text-lg sm:text-xl font-bold text-[#191919] mb-3">
                About
              </h2>

              <div className="space-y-3 text-sm text-[#191919]/85 leading-relaxed">
                <p>{personalInfo.aboutParagraphs[0]}</p>
                {aboutExpanded && (
                  <>
                    <p>{personalInfo.aboutParagraphs[1]}</p>
                    <p>{personalInfo.aboutParagraphs[2]}</p>
                  </>
                )}
              </div>

              <div className="mt-2.5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setAboutExpanded(!aboutExpanded)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#5E5E5E] hover:text-[#0A66C2] transition-colors"
                >
                  <span>{aboutExpanded ? "Show less" : "…see more"}</span>
                  {aboutExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* LinkedIn-Style Top Skills Sub-Card inside About */}
              <div className="mt-4 p-4 rounded-xl border border-[#191919]/10 bg-[#FAFAFA] flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-4 h-4 text-[#0A66C2] mt-0.5 shrink-0" />
                  <div>
                    <h3 className="text-xs font-bold text-[#191919]">
                      Top skills
                    </h3>
                    <p className="text-xs text-[#5E5E5E] mt-1 leading-relaxed">
                      {personalInfo.topSkills.join("  •  ")}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToSection("skills")}
                  className="p-2 rounded-full hover:bg-[#EDF3F8] text-[#5E5E5E] hover:text-[#0A66C2] transition-colors shrink-0"
                  aria-label="Jump to Skills section"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </section>

            {/* 4. FEATURED WORK CARD (LinkedIn Featured Carousel/Grid) */}
            <section id="featured" className="li-card overflow-hidden scroll-mt-24">
              <div className="p-5 sm:p-6 pb-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-[#191919]">
                      Featured
                    </h2>
                    <p className="text-xs text-[#5E5E5E] mt-0.5">
                      Live commercial client deployments, MERN platforms &amp; executive resume
                    </p>
                  </div>

                  {/* Interactive Filter Pills */}
                  <div className="flex items-center gap-1.5 bg-[#F4F2EE] p-1 rounded-full self-start sm:self-auto">
                    {[
                      { id: "commercial", label: `Commercial (${industryProjects.length})` },
                      { id: "builds", label: `Builds (${projects.length})` },
                      { id: "resume", label: "Resume" }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setFeaturedTab(tab.id)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                          featuredTab === tab.id
                            ? "bg-[#057642] text-white shadow-sm"
                            : "text-[#5E5E5E] hover:text-[#191919]"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tab 1: Commercial Client Work */}
                {featuredTab === "commercial" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {industryProjects.map((item) => (
                      <div
                        key={item.id}
                        className="group rounded-xl border border-[#191919]/10 bg-white overflow-hidden li-card-hover flex flex-col justify-between"
                      >
                        <div>
                          <div className="px-3.5 py-2 border-b border-[#191919]/08 flex items-center justify-between bg-[#FAFAFA]">
                            <span className="text-[11px] font-semibold text-[#057642] flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#057642]" />
                              {item.industry}
                            </span>
                            <span className="text-[10.5px] font-medium text-[#5E5E5E]">
                              {item.year}
                            </span>
                          </div>

                          <div
                            onClick={() => setSelectedProject(item)}
                            className="relative aspect-[16/9] overflow-hidden bg-[#F4F2EE] cursor-pointer"
                          >
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>

                          <div className="p-4 space-y-1.5">
                            <h3 className="text-sm font-bold text-[#191919] group-hover:text-[#0A66C2] transition-colors line-clamp-1">
                              {item.title}
                            </h3>
                            <p className="text-xs text-[#5E5E5E] line-clamp-2 leading-relaxed">
                              {item.summary}
                            </p>
                          </div>
                        </div>

                        <div className="px-4 pb-3.5 pt-2 flex items-center gap-2 border-t border-[#191919]/06">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(item)}
                            className="flex-1 py-1.5 px-3 rounded-full bg-[#EDF3F8] hover:bg-[#0A66C2] text-[#0A66C2] hover:text-white text-xs font-semibold transition-colors"
                          >
                            Case Study
                          </button>
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="py-1.5 px-3 rounded-full border border-[#191919]/15 hover:border-[#0A66C2] text-[#191919] hover:text-[#0A66C2] text-xs font-semibold inline-flex items-center gap-1 transition-colors"
                          >
                            <span>Live</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tab 2: Full-Stack & Academic Builds */}
                {featuredTab === "builds" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {projects.map((item) => (
                      <div
                        key={item.id}
                        className="group rounded-xl border border-[#191919]/10 bg-white overflow-hidden li-card-hover flex flex-col justify-between"
                      >
                        <div>
                          <div className="px-3.5 py-2 border-b border-[#191919]/08 flex items-center justify-between bg-[#FAFAFA]">
                            <span className="text-[11px] font-semibold text-[#0A66C2]">
                              {item.category}
                            </span>
                            <span className="text-[10.5px] font-medium text-[#5E5E5E]">
                              {item.year}
                            </span>
                          </div>

                          <div
                            onClick={() => setSelectedProject(item)}
                            className="relative aspect-[16/9] overflow-hidden bg-[#F4F2EE] cursor-pointer"
                          >
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>

                          <div className="p-4 space-y-1.5">
                            <h3 className="text-sm font-bold text-[#191919] group-hover:text-[#0A66C2] transition-colors line-clamp-1">
                              {item.title}
                            </h3>
                            <p className="text-xs text-[#5E5E5E] line-clamp-2 leading-relaxed">
                              {item.summary}
                            </p>
                            <div className="flex flex-wrap gap-1 pt-1">
                              {item.tech.slice(0, 3).map((t) => (
                                <span
                                  key={t}
                                  className="px-2 py-0.5 rounded bg-[#F4F2EE] text-[10.5px] font-medium text-[#5E5E5E]"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="px-4 pb-3.5 pt-2 flex items-center gap-2 border-t border-[#191919]/06">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(item)}
                            className="flex-1 py-1.5 px-3 rounded-full bg-[#EDF3F8] hover:bg-[#0A66C2] text-[#0A66C2] hover:text-white text-xs font-semibold transition-colors"
                          >
                            Details
                          </button>
                          {item.liveUrl && (
                            <a
                              href={item.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="py-1.5 px-3 rounded-full border border-[#191919]/15 hover:border-[#0A66C2] text-[#191919] hover:text-[#0A66C2] text-xs font-semibold inline-flex items-center gap-1 transition-colors"
                            >
                              <span>Open</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tab 3: Featured Resume Media Card */}
                {featuredTab === "resume" && (
                  <div className="rounded-xl border border-[#191919]/10 bg-[#FAFAFA] p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5">
                    <div className="w-full sm:w-48 aspect-[3/4] rounded-lg overflow-hidden border border-[#191919]/15 shadow-sm bg-white shrink-0">
                      <img
                        src={resumePreview}
                        alt="Ashmeet Singh Renu Resume"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="space-y-3 flex-1">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EDF3F8] text-[#0A66C2] text-[11px] font-semibold">
                        <FileText className="w-3 h-3" />
                        Updated 2026 Curriculum Vitae
                      </span>
                      <h3 className="text-base font-bold text-[#191919]">
                        Resume | Full-Stack Developer | MERN &amp; TypeScript | MCA (AI &amp; ML)
                      </h3>
                      <p className="text-xs text-[#5E5E5E] leading-relaxed">
                        Highlights Digital Buddies experience, full-stack projects (PhysioPrime, CRESTSHORE, Shutter &amp; Stripes), D.Y. Patil MCA (AI &amp; ML), and INTI Malaysia international mobility.
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        <a
                          href={personalInfo.resumePdf}
                          download="Ashmeet_Singh_Renu_Resume.pdf"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-semibold transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download PDF</span>
                        </a>
                        <Link
                          to="/resume"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#0A66C2] text-[#0A66C2] hover:bg-[#EDF3F8] text-xs font-semibold transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Full Resume Page</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* LinkedIn-style Full-Width Card Footer Action */}
              <Link
                to="/projects"
                className="flex items-center justify-center gap-2 py-3.5 border-t border-[#191919]/10 text-sm font-semibold text-[#5E5E5E] hover:text-[#191919] hover:bg-[#F8F7F4] transition-colors"
              >
                <span>Show all {industryProjects.length + projects.length} projects in Interactive Blueprint View</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </section>

            {/* 5. EXPERIENCE CARD (LinkedIn Timeline) */}
            <section id="experience" className="li-card p-5 sm:p-6 scroll-mt-24">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg sm:text-xl font-bold text-[#191919]">
                  Experience
                </h2>
                <span className="text-xs font-medium text-[#5E5E5E]">
                  {experienceHistory.length} roles
                </span>
              </div>

              <div className="divide-y divide-[#191919]/10">
                {experienceHistory.map((exp, idx) => (
                  <div key={idx} className={`${idx > 0 ? "pt-5" : ""} ${idx < experienceHistory.length - 1 ? "pb-5" : ""} flex gap-3.5 sm:gap-4`}>
                    {/* Company Emblem */}
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 border ${
                        exp.isCurrent
                          ? "bg-[#0A66C2] text-white border-[#0A66C2]"
                          : "bg-[#EDF3F8] text-[#0A66C2] border-[#0A66C2]/15"
                      }`}
                    >
                      {exp.shortCode}
                    </div>

                    <div className="flex-1 min-w-0 space-y-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-bold text-[#191919]">
                            {exp.role}
                          </h3>
                          {exp.isCurrent && (
                            <span className="px-2 py-0.5 rounded-full bg-[#E6F4EA] text-[#057642] text-[10.5px] font-semibold">
                              Present
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-medium text-[#191919]/90">
                          {exp.company} · <span className="text-[#5E5E5E]">{exp.type}</span>
                        </p>
                        <p className="text-xs text-[#5E5E5E] mt-0.5">
                          {exp.period} {exp.duration ? `· ${exp.duration}` : ""}
                        </p>
                        <p className="text-xs text-[#5E5E5E]">{exp.location}</p>
                      </div>

                      <p className="text-xs sm:text-[13.5px] text-[#191919]/80 leading-relaxed">
                        {exp.description}
                      </p>

                      {exp.achievements && (
                        <ul className="space-y-1.5 pt-1">
                          {exp.achievements.map((point, pIdx) => (
                            <li
                              key={pIdx}
                              className="flex items-start gap-2 text-xs sm:text-[13px] text-[#191919]/80 leading-relaxed"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#0A66C2] mt-0.5 shrink-0" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* LinkedIn-Style Skills Inline Strip */}
                      {exp.skills && (
                        <div className="flex items-center gap-1.5 text-xs text-[#191919] pt-1">
                          <Sparkles className="w-3.5 h-3.5 text-[#0A66C2] shrink-0" />
                          <span className="font-semibold">Skills:</span>
                          <span className="text-[#5E5E5E]">{exp.skills.join(" · ")}</span>
                        </div>
                      )}

                      {/* Verified Offer Letter / Completion Certificate Attachments */}
                      {exp.documents && exp.documents.length > 0 && (
                        <div className="pt-2 flex flex-wrap gap-3">
                          {exp.documents.map((doc, dIdx) => (
                            <button
                              key={dIdx}
                              type="button"
                              onClick={() =>
                                setSelectedCert({
                                  id: `exp-doc-${dIdx}`,
                                  title: doc.title,
                                  issuer: exp.company,
                                  date: exp.period,
                                  image: doc.image,
                                  pdf: doc.pdf,
                                  skillsLearned: exp.skills
                                })
                              }
                              className="group flex items-center gap-2.5 p-2 pr-3 rounded-xl border border-[#191919]/10 hover:border-[#0A66C2]/40 bg-[#FAFAFA] hover:bg-[#EDF3F8]/50 transition-all text-left"
                            >
                              <div className="w-12 h-9 rounded-md overflow-hidden border border-[#191919]/10 bg-white shrink-0">
                                <img
                                  src={doc.image}
                                  alt={doc.title}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                />
                              </div>
                              <div>
                                <div className="text-xs font-semibold text-[#191919] group-hover:text-[#0A66C2]">
                                  {doc.title}
                                </div>
                                <div className="text-[10.5px] text-[#5E5E5E]">
                                  Click to inspect PDF
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. EDUCATION CARD (Clean 3-Entry Consolidated Academic List) */}
            <section id="education" className="li-card p-5 sm:p-6 scroll-mt-24">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg sm:text-xl font-bold text-[#191919]">
                  Education
                </h2>
                <span className="text-xs font-medium text-[#5E5E5E]">
                  Academic Track
                </span>
              </div>

              <div className="divide-y divide-[#191919]/10">
                {educationHistory.map((edu, idx) => (
                  <div
                    key={idx}
                    className={`${idx > 0 ? "pt-5" : ""} ${idx < educationHistory.length - 1 ? "pb-5" : ""} flex gap-3.5 sm:gap-4`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${edu.accent} text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-sm`}
                    >
                      {edu.shortCode}
                    </div>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base font-bold text-[#191919]">
                          {edu.institution}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#EDF3F8] text-[#0A66C2] text-[11px] font-semibold">
                          {edu.badge}
                        </span>
                      </div>

                      <p className="text-sm font-medium text-[#191919]/90">
                        {edu.title}
                      </p>
                      <p className="text-xs text-[#5E5E5E]">
                        {edu.period} · {edu.location}
                      </p>

                      {edu.highlights && (
                        <ul className="pt-1.5 space-y-1">
                          {edu.highlights.map((item, hIdx) => (
                            <li
                              key={hIdx}
                              className="text-xs text-[#5E5E5E] leading-relaxed flex items-start gap-2"
                            >
                              <span className="text-[#0A66C2] font-bold">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {edu.skills && (
                        <div className="flex items-center gap-1.5 text-xs pt-1">
                          <GraduationCap className="w-3.5 h-3.5 text-[#0A66C2] shrink-0" />
                          <span className="text-[#5E5E5E] font-medium">
                            {edu.skills.join(" · ")}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 7. LICENSES & CERTIFICATIONS PREVIEW CARD */}
            <section id="certifications" className="li-card overflow-hidden scroll-mt-24">
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-[#191919]">
                      Licenses &amp; certifications
                    </h2>
                    <p className="text-xs text-[#5E5E5E] mt-0.5">
                      Fortune 500 Forage job simulations &amp; full-stack credentials
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#EDF3F8] text-[#0A66C2] text-xs font-bold">
                    16 Total
                  </span>
                </div>

                <div className="divide-y divide-[#191919]/10">
                  {previewCertificates.map((cert, idx) => (
                    <div
                      key={cert.id}
                      className={`${idx > 0 ? "pt-4" : ""} ${idx < previewCertificates.length - 1 ? "pb-4" : ""} flex items-start gap-3.5`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="w-14 h-11 rounded-lg overflow-hidden border border-[#191919]/10 bg-[#F4F2EE] shrink-0 hover:opacity-90 transition-opacity"
                        aria-label={`Inspect ${cert.title}`}
                      >
                        <img
                          src={cert.image}
                          alt={cert.title}
                          className="w-full h-full object-cover"
                        />
                      </button>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-bold text-[#191919]">
                          {cert.title}
                        </h3>
                        <p className="text-xs text-[#5E5E5E]">
                          {cert.issuer} · Issued {cert.date}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedCert(cert)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-[#191919]/25 hover:border-[#0A66C2] hover:bg-[#EDF3F8] text-xs font-semibold text-[#191919] hover:text-[#0A66C2] transition-colors"
                          >
                            <span>Show credential</span>
                            <ExternalLink className="w-3 h-3" />
                          </button>
                          {cert.skillsLearned && (
                            <span className="text-[11px] text-[#5E5E5E] hidden sm:inline">
                              {cert.skillsLearned.slice(0, 2).join(" · ")}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                to="/certificates"
                className="flex items-center justify-center gap-2 py-3.5 border-t border-[#191919]/10 text-sm font-semibold text-[#5E5E5E] hover:text-[#191919] hover:bg-[#F8F7F4] transition-colors"
              >
                <span>Show all 16 licenses &amp; certifications</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </section>

            {/* 8. SKILLS & INTERACTIVE ENDORSEMENTS CARD */}
            <section id="skills" className="li-card p-5 sm:p-6 scroll-mt-24">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-[#191919]">
                    Skills
                  </h2>
                  <p className="text-xs text-[#5E5E5E] mt-0.5">
                    Click <strong className="text-[#191919]">Endorse</strong> on any competency to validate
                  </p>
                </div>
              </div>

              {/* Domain Filter Tabs */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                <button
                  type="button"
                  onClick={() => setActiveSkillCategory("all")}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    activeSkillCategory === "all"
                      ? "bg-[#057642] text-white"
                      : "bg-[#F4F2EE] text-[#5E5E5E] hover:text-[#191919]"
                  }`}
                >
                  All Domains
                </button>
                {skillCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveSkillCategory(cat.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      activeSkillCategory === cat.id
                        ? "bg-[#057642] text-white"
                        : "bg-[#F4F2EE] text-[#5E5E5E] hover:text-[#191919]"
                    }`}
                  >
                    {cat.name.split(" ")[0]}
                  </button>
                ))}
              </div>

              {/* Skills Rows */}
              <div className="space-y-5">
                {visibleSkillCategories.map((category) => (
                  <div key={category.id} className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#0A66C2] flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5" />
                        {category.name}
                      </h3>
                      <span className="text-[11px] text-[#5E5E5E]">
                        {category.skills.length} skills
                      </span>
                    </div>

                    <div className="divide-y divide-[#191919]/08 border border-[#191919]/08 rounded-xl overflow-hidden bg-[#FAFAFA]">
                      {category.skills.map((skill, sIdx) => {
                        const isEndorsed = Boolean(endorsedSkills[skill.name]);
                        return (
                          <div
                            key={sIdx}
                            className="p-3.5 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <div className="flex-1 min-w-0 space-y-1.5">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-[#191919]">
                                  {skill.name}
                                </span>
                                <span className="px-2 py-0.5 rounded bg-[#F4F2EE] text-[10px] font-semibold text-[#5E5E5E]">
                                  {skill.tag}
                                </span>
                              </div>
                              <div className="flex items-center gap-2.5">
                                <div className="h-1.5 flex-1 max-w-[220px] bg-[#EDF3F8] rounded-full overflow-hidden">
                                  <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${skill.level}%` }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8 }}
                                    className="h-full bg-[#0A66C2] rounded-full"
                                  />
                                </div>
                                <span className="text-[11px] font-mono font-semibold text-[#5E5E5E]">
                                  {skill.level}%
                                </span>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => toggleEndorse(skill.name)}
                              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all self-start sm:self-center shrink-0 ${
                                isEndorsed
                                  ? "bg-[#EDF3F8] border-[#0A66C2] text-[#0A66C2]"
                                  : "bg-white border-[#191919]/20 text-[#5E5E5E] hover:border-[#0A66C2] hover:text-[#0A66C2]"
                              }`}
                            >
                              {isEndorsed ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Endorsed</span>
                                </>
                              ) : (
                                <>
                                  <ThumbsUp className="w-3.5 h-3.5" />
                                  <span>Endorse</span>
                                </>
                              )}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* ==============================================================
              RIGHT STICKY SIDEBAR (~32% — 4/12)
          ============================================================== */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-[82px]">
            {/* 1. Public Profile URL & Section Quick-Jump */}
            <div className="li-card p-5 space-y-4">
              <div className="pb-3.5 border-b border-[#191919]/10">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-sm font-bold text-[#191919]">
                    Public portfolio &amp; URL
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(`https://${personalInfo.portfolioDomain}`, "domain")
                    }
                    className="text-xs font-semibold text-[#0A66C2] hover:underline inline-flex items-center gap-1"
                  >
                    {copiedField === "domain" ? (
                      <>
                        <Check className="w-3 h-3 text-[#057642]" />
                        <span className="text-[#057642]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-[#5E5E5E] truncate">
                  {personalInfo.portfolioDomain}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#5E5E5E] mb-2.5">
                  On This Profile
                </h3>
                <nav className="space-y-1" aria-label="Profile sections">
                  {SECTION_LINKS.map((sec) => {
                    const isActive = activeSection === sec.id;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => scrollToSection(sec.id)}
                        className={`w-full px-3 py-2 rounded-lg text-left text-xs font-semibold flex items-center justify-between transition-colors ${
                          isActive
                            ? "bg-[#EDF3F8] text-[#0A66C2]"
                            : "text-[#5E5E5E] hover:bg-[#F4F2EE] hover:text-[#191919]"
                        }`}
                      >
                        <span>{sec.label}</span>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0A66C2]" />
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* 2. Live Shipped Commercial Websites (Repurposed LinkedIn Sidebar Card) */}
            <div className="li-card p-5">
              <div className="flex items-center justify-between mb-3.5">
                <div>
                  <h3 className="text-sm font-bold text-[#191919]">
                    Live Client Platforms
                  </h3>
                  <p className="text-[11px] text-[#5E5E5E]">
                    Production websites shipped in 2025–2026
                  </p>
                </div>
                <span className="w-2 h-2 rounded-full bg-[#057642] animate-pulse" />
              </div>

              <div className="divide-y divide-[#191919]/08">
                {(showAllSidebarSites ? industryProjects : industryProjects.slice(0, 5)).map((site) => (
                  <div
                    key={site.id}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(site)}
                      className="flex items-center gap-2.5 text-left min-w-0 group"
                    >
                      <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#191919]/10 bg-[#F4F2EE] shrink-0">
                        <img
                          src={site.image}
                          alt={site.client}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#191919] group-hover:text-[#0A66C2] truncate">
                          {site.client}
                        </div>
                        <div className="text-[11px] text-[#5E5E5E] truncate">
                          {site.industry}
                        </div>
                      </div>
                    </button>

                    <a
                      href={site.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 rounded-full border border-[#191919]/20 hover:border-[#0A66C2] hover:bg-[#EDF3F8] text-[11px] font-semibold text-[#191919] hover:text-[#0A66C2] transition-colors shrink-0 inline-flex items-center gap-1"
                    >
                      <span>Visit</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                ))}
              </div>

              {industryProjects.length > 5 && (
                <button
                  type="button"
                  onClick={() => setShowAllSidebarSites((prev) => !prev)}
                  className="mt-3 pt-3 w-full border-t border-[#191919]/08 text-xs font-semibold text-[#0A66C2] hover:underline flex items-center justify-center gap-1"
                >
                  <span>
                    {showAllSidebarSites
                      ? "Show fewer platforms"
                      : `Show all ${industryProjects.length} live platforms`}
                  </span>
                  {showAllSidebarSites ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              )}
            </div>

            {/* 3. Direct Recruiter Contact Card */}
            <div className="li-card p-5 space-y-3.5">
              <h3 className="text-sm font-bold text-[#191919] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#0A66C2]" />
                <span>Quick Recruiter Contact</span>
              </h3>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#F8F7F4] border border-[#191919]/06">
                  <span className="flex items-center gap-2 text-[#191919] font-medium truncate">
                    <Mail className="w-3.5 h-3.5 text-[#0A66C2] shrink-0" />
                    <span className="truncate">{personalInfo.email}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(personalInfo.email, "sidebarEmail")}
                    className="text-[#0A66C2] hover:underline font-semibold ml-2 shrink-0"
                  >
                    {copiedField === "sidebarEmail" ? "Copied" : "Copy"}
                  </button>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#F8F7F4] border border-[#191919]/06">
                  <span className="flex items-center gap-2 text-[#191919] font-medium">
                    <Phone className="w-3.5 h-3.5 text-[#0A66C2] shrink-0" />
                    <span>{personalInfo.phone}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(personalInfo.phone, "sidebarPhone")}
                    className="text-[#0A66C2] hover:underline font-semibold ml-2 shrink-0"
                  >
                    {copiedField === "sidebarPhone" ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2 rounded-full border border-[#191919]/15 hover:bg-[#F4F2EE] text-xs font-semibold text-[#191919] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2 rounded-full border border-[#0A66C2] text-[#0A66C2] hover:bg-[#EDF3F8] text-xs font-semibold transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* 4. Engineering Pillars Card */}
            <div className="li-card p-5 space-y-3">
              <h3 className="text-sm font-bold text-[#191919] flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#0A66C2]" />
                <span>How I Engineer</span>
              </h3>
              <div className="space-y-2.5">
                {coreValues.map((val, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-[#F8F7F4] border border-[#191919]/06"
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-xs font-bold text-[#191919]">
                        {val.title}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#EDF3F8] text-[#0A66C2]">
                        {val.badge}
                      </span>
                    </div>
                    <p className="text-[11.5px] text-[#5E5E5E] leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* LinkedIn-Style Contact Info Modal */}
      <AnimatePresence>
        {showContactModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowContactModal(false)}
              className="absolute inset-0 bg-[#191919]/60 backdrop-blur-sm cursor-pointer"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-md bg-white rounded-2xl border border-[#191919]/10 shadow-2xl overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-[#191919]/10 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#191919]">
                    {personalInfo.fullName}
                  </h3>
                  <p className="text-xs text-[#5E5E5E]">Contact Information</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowContactModal(false)}
                  className="p-2 rounded-full text-[#5E5E5E] hover:bg-[#F4F2EE] hover:text-[#191919] transition-colors"
                  aria-label="Close contact dialog"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                {[
                  {
                    label: "Email",
                    value: personalInfo.email,
                    href: `mailto:${personalInfo.email}`,
                    icon: Mail,
                    copyKey: "modalEmail"
                  },
                  {
                    label: "Phone",
                    value: personalInfo.phone,
                    href: `tel:${personalInfo.phone}`,
                    icon: Phone,
                    copyKey: "modalPhone"
                  },
                  {
                    label: "LinkedIn Profile",
                    value: "linkedin.com/in/ashmeet-singh-renu",
                    href: personalInfo.socials.linkedin,
                    icon: Linkedin,
                    external: true
                  },
                  {
                    label: "GitHub Repositories",
                    value: "github.com/ASHMEETSINGHRENU",
                    href: personalInfo.socials.github,
                    icon: Github,
                    external: true
                  }
                ].map((row) => {
                  const Icon = row.icon;
                  return (
                    <div
                      key={row.label}
                      className="flex items-start justify-between gap-3 pb-3 border-b border-[#191919]/08 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <Icon className="w-4 h-4 text-[#0A66C2] mt-0.5 shrink-0" />
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#191919]">
                            {row.label}
                          </div>
                          <a
                            href={row.href}
                            target={row.external ? "_blank" : undefined}
                            rel={row.external ? "noopener noreferrer" : undefined}
                            className="text-xs font-medium text-[#0A66C2] hover:underline break-all"
                          >
                            {row.value}
                          </a>
                        </div>
                      </div>
                      {row.copyKey && (
                        <button
                          type="button"
                          onClick={() => handleCopy(row.value, row.copyKey)}
                          className="px-2.5 py-1 rounded-full bg-[#F4F2EE] hover:bg-[#EDF3F8] text-[11px] font-semibold text-[#191919] hover:text-[#0A66C2] shrink-0"
                        >
                          {copiedField === row.copyKey ? "Copied!" : "Copy"}
                        </button>
                      )}
                    </div>
                  );
                })}

                <div className="pt-2 flex gap-2.5">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-semibold transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Send Direct Email</span>
                  </a>
                  <a
                    href={personalInfo.resumePdf}
                    download="Ashmeet_Singh_Renu_Resume.pdf"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full border border-[#0A66C2] text-[#0A66C2] hover:bg-[#EDF3F8] text-xs font-semibold transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Resume PDF</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Global Project Inspection Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {/* Global Certificate / Offer Letter Lightbox Modal */}
      {selectedCert && (
        <CertificateModal
          certificate={selectedCert}
          certificatesList={
            previewCertificates.some((c) => c.id === selectedCert.id)
              ? previewCertificates
              : [selectedCert]
          }
          onSelectIndex={(index) =>
            setSelectedCert(previewCertificates[index] || selectedCert)
          }
          onClose={() => setSelectedCert(null)}
        />
      )}

      <Footer />
    </div>
  );
};

export default Home;
