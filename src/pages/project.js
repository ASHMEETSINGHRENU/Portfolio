// client/src/pages/project.js
import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import ProjectModal from "../components/ProjectModal";
import { projects, industryProjects, personalInfo } from "../data/portfolioData";

const FILTER_TABS = [
  { id: "all", label: "All" },
  { id: "production", label: "Production" },
  { id: "Full Stack", label: "Full Stack" },
  { id: "Web Application", label: "Web Apps" },
  { id: "Software & Systems", label: "Systems" }
];

const getShortTitle = (title) => {
  if (!title) return "";
  return title.split("—")[0].split("–")[0].trim();
};

const getCleanDomain = (url, fallback) => {
  if (!url) return fallback || "";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return fallback || "";
  }
};

const Project = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  // Unified gallery catalog: 10 production platforms first, then 6 engineering builds
  const allProjects = useMemo(() => {
    const prodItems = industryProjects.map((item) => ({
      ...item,
      filterGroup: "production",
      badgeLabel: "Production",
      badgeColor: "#4177ff"
    }));

    const labItems = projects.map((item) => ({
      ...item,
      filterGroup: item.category,
      badgeLabel:
        item.category === "Full Stack"
          ? "Full Stack"
          : item.category === "Web Application"
          ? "Web App"
          : "Systems",
      badgeColor: "#41a9ff"
    }));

    return [...prodItems, ...labItems];
  }, []);

  const visibleProjects = useMemo(() => {
    if (activeFilter === "all") return allProjects;
    return allProjects.filter((item) => item.filterGroup === activeFilter);
  }, [activeFilter, allProjects]);

  return (
    <div
      className="min-h-screen bg-[#ffffff] text-[#333333] flex flex-col selection:bg-[#202020] selection:text-[#ffffff]"
      style={{
        fontFamily:
          "'PP Neue Montreal', 'Inter Tight', 'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        letterSpacing: "0.02em"
      }}
    >
      <Navbar />

      <main className="flex-grow pt-[116px] sm:pt-[132px] pb-[84px] px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto">
          {/* ================================================================
              ABOVE THE FOLD — QUIET EDITORIAL HERO (TEXT-ONLY, PURE WHITE)
          ================================================================ */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-[620px] mx-auto mb-[48px]"
          >
            <h1 className="text-[32px] sm:text-[38px] font-medium leading-[1.11] text-[#333333]">
              Selected projects built for
              <br />
              production and scale.
            </h1>

            <p className="mt-[16px] text-[14px] sm:text-[15px] font-normal leading-[1.6] text-[#838383]">
              {industryProjects.length} live client platforms and {projects.length} full-stack engineering builds.
            </p>

            {/* Primary Dark Pill + Secondary Ghost Pill (100px radius only) */}
            <div className="mt-[24px] flex flex-wrap items-center justify-center gap-[8px]">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center justify-center rounded-[100px] bg-[#202020] hover:bg-[#333333] text-[#ffffff] text-[13px] font-medium leading-none px-[18px] py-[10px] transition-colors"
              >
                Start a project
              </a>

              <Link
                to="/resume"
                className="inline-flex items-center justify-center rounded-[100px] bg-transparent border border-[#555555] text-[#555555] hover:text-[#333333] hover:border-[#333333] text-[13px] font-medium leading-none px-[18px] py-[10px] transition-colors"
              >
                View resume
              </Link>
            </div>
          </motion.section>

          {/* ================================================================
              CENTERED FILTER TAB BAR (GHOST LABELS + #202020 ACTIVE PILL)
          ================================================================ */}
          <nav
            aria-label="Project categories"
            className="flex flex-wrap items-center justify-center gap-x-[20px] gap-y-[10px] mb-[36px]"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative rounded-[100px] text-[13px] font-medium leading-none transition-colors ${
                    isActive
                      ? "text-[#ffffff] px-[18px] py-[8px]"
                      : "text-[#333333] hover:text-[#838383] px-[4px] py-[8px]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="jp-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-[100px] bg-[#202020]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* ================================================================
              3-COLUMN MONOCHROME MUSEUM GALLERY GRID (12px RADIUS, 8px GAPS)
          ================================================================ */}
          <motion.section
            layout
            aria-label="Projects gallery"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-[8px] gap-y-[22px]"
          >
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((item) => {
                const shortTitle = getShortTitle(item.title);
                const subtitle =
                  item.filterGroup === "production"
                    ? getCleanDomain(item.liveUrl, item.year)
                    : item.year;

                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="group bg-[#ffffff]"
                  >
                    {/* Edge-to-Edge 12px Thumbnail Frame — No Border, No Shadow, No Padding */}
                    <div
                      onClick={() => setSelectedProject(item)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedProject(item);
                        }
                      }}
                      aria-label={`Inspect ${shortTitle}`}
                      className="relative aspect-[16/10] w-full rounded-[12px] overflow-hidden bg-[#f5f5f5] cursor-pointer"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />

                      {/* Sole Chromatic Punctuation: 100px Pill Badge (#4177ff / #41a9ff) */}
                      <span
                        className="absolute top-[12px] left-[12px] rounded-[100px] px-[10px] py-[4px] text-[11px] font-medium leading-[1.2] text-[#ffffff]"
                        style={{ backgroundColor: item.badgeColor }}
                      >
                        {item.badgeLabel}
                      </span>

                      {/* Subtle Hover Actions Overlay (Quiet Pill Buttons Only) */}
                      <div className="absolute inset-0 bg-[#202020]/35 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200 flex items-end justify-between p-[12px]">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProject(item);
                          }}
                          className="rounded-[100px] bg-[#202020] text-[#ffffff] text-[12px] font-medium leading-none px-[14px] py-[8px] transition-opacity hover:opacity-90"
                        >
                          Details
                        </button>

                        {item.liveUrl && (
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-[4px] rounded-[100px] bg-[#ffffff] text-[#333333] text-[12px] font-medium leading-none px-[14px] py-[8px] transition-opacity hover:opacity-90"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="w-[13px] h-[13px]" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Ultra-Quiet Single-Line Caption */}
                    <div className="flex items-baseline justify-between gap-[8px] pt-[10px] px-[2px]">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(item)}
                        className="text-[14px] font-medium leading-[1.43] text-[#333333] hover:text-[#838383] transition-colors truncate text-left"
                      >
                        {shortTitle}
                      </button>

                      <span className="text-[12px] font-normal leading-[1.2] text-[#838383] shrink-0">
                        {subtitle}
                      </span>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.section>
        </div>
      </main>

      {/* Jp Floating Contact Bubble — Bottom Right (Single Allowed 5px Shadow) */}
      <a
        href={`mailto:${personalInfo.email}`}
        aria-label="Send email to Ashmeet Singh"
        title="Get in touch"
        className="fixed bottom-[24px] right-[24px] z-30 w-[44px] h-[44px] rounded-[100px] bg-[#202020] hover:bg-[#333333] text-[#ffffff] flex items-center justify-center transition-colors"
        style={{ boxShadow: "rgba(0, 0, 0, 0.45) 0px 5px 5px 0px" }}
      >
        <Mail className="w-[18px] h-[18px]" />
      </a>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      <Footer />
    </div>
  );
};

export default Project;
