// client/src/components/navbar.js
import React, { useState, useEffect, useRef } from "react";
import { NavLink, useLocation, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  FolderGit2,
  Award,
  FileText,
  Menu,
  X,
  Search,
  Mail,
  Briefcase,
  GraduationCap,
  Cpu,
  Globe,
  ArrowUpRight
} from "lucide-react";
import ScrollProgress from "./ScrollProgress";
import { personalInfo } from "../data/portfolioData";

const quickJumpItems = [
  { label: "Production Projects (10 Live)", hint: "Section", path: "/home#featured", icon: Globe },
  { label: "Experience & Digital Buddies", hint: "Section", path: "/home#experience", icon: Briefcase },
  { label: "Skills & Endorsements", hint: "Section", path: "/home#skills", icon: Cpu },
  { label: "Education (D.Y. Patil & INTI)", hint: "Section", path: "/home#education", icon: GraduationCap },
  { label: "Case-File Projects Blueprint", hint: "Page", path: "/projects", icon: FolderGit2 },
  { label: "16+ Verified Certifications", hint: "Page", path: "/certificates", icon: Award },
  { label: "Executive Resume (PDF)", hint: "Page", path: "/resume", icon: FileText }
];

const Navbar = ({ forceSolid = false }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const searchBoxRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: "Profile", path: "/home", icon: Home },
    { name: "Projects", path: "/projects", icon: FolderGit2 },
    { name: "Credentials", path: "/certificates", icon: Award },
    { name: "Resume", path: "/resume", icon: FileText }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setSearchFocused(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredQuickJumps = quickJumpItems.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const handleQuickJump = (targetPath) => {
    setSearchFocused(false);
    setSearchQuery("");
    if (targetPath.includes("#")) {
      const [routePart, hashPart] = targetPath.split("#");
      if (location.pathname !== routePart) {
        navigate(routePart);
        setTimeout(() => {
          const el = document.getElementById(hashPart);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 180);
      } else {
        const el = document.getElementById(hashPart);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      navigate(targetPath);
    }
  };

  return (
    <>
      <ScrollProgress />

      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 font-interTight border-b ${
          scrolled || forceSolid
            ? "bg-white/95 backdrop-blur-xl border-[#191919]/10 shadow-[0_2px_14px_rgba(25,25,25,0.06)]"
            : "bg-white/95 backdrop-blur-md border-[#191919]/08"
        }`}
      >
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-[60px] gap-3">
            {/* Left: LinkedIn-style Brand Mark + Interactive Search Bar */}
            <div className="flex items-center gap-3 flex-1 max-w-md">
              <Link
                to="/home"
                className="group flex items-center gap-2.5 shrink-0"
                aria-label="Ashmeet Singh Renu Home"
              >
                <div className="w-9 h-9 rounded-lg bg-[#0A66C2] group-hover:bg-[#004182] transition-colors flex items-center justify-center shadow-sm">
                  <span className="font-extrabold text-[15px] tracking-tight text-white">
                    AS
                  </span>
                </div>
                <div className="hidden sm:flex lg:hidden xl:flex flex-col leading-tight">
                  <span className="font-bold text-sm text-[#191919] tracking-tight">
                    Ashmeet Singh
                  </span>
                  <span className="text-[10.5px] font-medium text-[#5E5E5E]">
                    Full-Stack Engineer
                  </span>
                </div>
              </Link>

              {/* LinkedIn-Style Interactive Quick-Jump Search */}
              <div ref={searchBoxRef} className="relative hidden md:block flex-1 max-w-[270px]">
                <div
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all ${
                    searchFocused
                      ? "bg-white border-[#0A66C2] ring-2 ring-[#0A66C2]/15"
                      : "bg-[#EDF3F8] border-transparent hover:border-[#0A66C2]/30"
                  }`}
                >
                  <Search className="w-3.5 h-3.5 text-[#5E5E5E] shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onFocus={() => setSearchFocused(true)}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Jump to skills, projects, exp…"
                    aria-label="Search portfolio sections"
                    className="w-full bg-transparent text-xs text-[#191919] placeholder:text-[#5E5E5E] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="text-[#5E5E5E] hover:text-[#191919]"
                      aria-label="Clear search"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <AnimatePresence>
                  {searchFocused && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.16 }}
                      className="absolute left-0 right-0 mt-2 bg-white rounded-xl border border-[#191919]/10 shadow-xl overflow-hidden py-1.5 z-50"
                    >
                      <div className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#5E5E5E]">
                        Quick Navigate
                      </div>
                      {filteredQuickJumps.length > 0 ? (
                        filteredQuickJumps.map((item) => {
                          const Icon = item.icon;
                          return (
                            <button
                              key={item.path}
                              type="button"
                              onClick={() => handleQuickJump(item.path)}
                              className="w-full px-3 py-2 flex items-center justify-between text-left hover:bg-[#EDF3F8] transition-colors"
                            >
                              <span className="flex items-center gap-2 text-xs font-medium text-[#191919]">
                                <Icon className="w-3.5 h-3.5 text-[#0A66C2]" />
                                {item.label}
                              </span>
                              <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-[#F4F2EE] text-[#5E5E5E]">
                                {item.hint}
                              </span>
                            </button>
                          );
                        })
                      ) : (
                        <div className="px-3 py-3 text-xs text-[#5E5E5E]">
                          No matching sections found.
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Center: Classic LinkedIn Icon-over-Label Tabs */}
            <nav className="hidden md:flex items-stretch h-full" aria-label="Main navigation">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = location.pathname === link.path;
                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={`relative px-4 lg:px-5 flex flex-col items-center justify-center gap-0.5 transition-colors ${
                      isActive
                        ? "text-[#191919]"
                        : "text-[#5E5E5E] hover:text-[#191919]"
                    }`}
                  >
                    <Icon
                      className={`w-[19px] h-[19px] transition-transform ${
                        isActive ? "text-[#0A66C2]" : ""
                      }`}
                    />
                    <span className={`text-[11px] leading-none ${isActive ? "font-semibold" : "font-medium"}`}>
                      {link.name}
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="li-nav-underline"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute bottom-0 inset-x-2 h-[2.5px] rounded-t-full bg-[#191919]"
                      />
                    )}
                  </NavLink>
                );
              })}
            </nav>

            {/* Right: Divider + Executive Contact Pill */}
            <div className="hidden md:flex items-center gap-2.5 pl-3 border-l border-[#191919]/10">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white bg-[#0A66C2] hover:bg-[#004182] transition-all shadow-sm"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#70E0A8] animate-pulse" />
                <span>Connect</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg text-[#191919] hover:bg-[#F4F2EE] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[60px] z-40 md:hidden bg-white border-b border-[#191919]/10 p-4 shadow-xl font-interTight"
          >
            <div className="flex flex-col space-y-1.5">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = location.pathname === link.path;
                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors ${
                      isActive
                        ? "bg-[#EDF3F8] text-[#0A66C2] font-semibold"
                        : "text-[#191919]/75 hover:bg-[#F4F2EE] hover:text-[#191919] font-medium"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{link.name}</span>
                  </NavLink>
                );
              })}

              <div className="pt-3 mt-2 border-t border-[#191919]/10">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-[#0A66C2] text-white text-sm font-semibold"
                >
                  <Mail className="w-4 h-4" />
                  <span>{personalInfo.email}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
