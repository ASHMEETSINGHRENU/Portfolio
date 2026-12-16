// client/src/pages/resume.js
import React from "react";
import { motion } from "framer-motion";
import {
  Download,
  Eye,
  FileText,
  Award,
  GraduationCap,
  Code,
  Database,
  Cloud,
  Server,
  ExternalLink,
  ShieldCheck,
  Globe
} from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { personalInfo } from "../data/portfolioData";

const Resume = () => {
  const pdfFile = personalInfo.resumePdf;

  const stats = [
    { icon: Globe, label: "Production Platforms", value: "10+" },
    { icon: Code, label: "Total Projects Delivered", value: "30+" },
    { icon: Award, label: "Verified Credentials", value: "16+" },
    { icon: GraduationCap, label: "MCA (AI & ML) CGPA", value: "8.29" }
  ];

  const quickInfo = [
    { icon: GraduationCap, label: "Current Education", value: "MCA (AI & ML)", detail: "D.Y. Patil University, Pune (2024 – 2026)" },
    { icon: Award, label: "International Exposure", value: "Mobility Program", detail: "INTI International University, Malaysia" },
    { icon: Code, label: "Core Specialization", value: "Full Stack & MERN", detail: "React, TypeScript, Node.js, Express, MongoDB" },
    { icon: ShieldCheck, label: "Availability Status", value: "Immediate", detail: "Open to Full-Time Roles & High-Impact Work" }
  ];

  const skillGauges = [
    { name: "Front-End Architecture (React, Tailwind)", level: 92, icon: Code },
    { name: "Back-End & REST APIs (Node.js, Express)", level: 88, icon: Server },
    { name: "Database Engineering (MongoDB, MySQL)", level: 86, icon: Database },
    { name: "Cloud & Dev Tools (Git, AWS, Postman)", level: 82, icon: Cloud }
  ];

  return (
    <div className="min-h-screen bg-[#F4F2EE] text-[#191919] flex flex-col font-interTight">
      <Navbar />

      <main className="flex-grow pt-[88px] pb-20 px-4 sm:px-6">
        <div className="max-w-[1180px] mx-auto space-y-6">
          {/* Header Card */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="li-card p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDF3F8] text-[#0A66C2] text-xs font-semibold">
                <FileText className="w-3.5 h-3.5" />
                <span>Curriculum Vitae · 2026 Edition</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#191919]">
                Executive <span className="cobalt-text-gradient">Resume</span> &amp; Profile
              </h1>
              <p className="text-sm text-[#5E5E5E] leading-relaxed">
                Updated technical background covering Digital Buddies, full-stack MERN/TypeScript architecture, commercial deployments, and MCA (AI &amp; ML).
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={pdfFile}
                download="Ashmeet_Singh_Renu_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white font-semibold text-sm shadow-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>
              <a
                href={pdfFile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0A66C2] text-[#0A66C2] hover:bg-[#EDF3F8] font-semibold text-sm transition-colors"
              >
                <Eye className="w-4 h-4" />
                <span>Open PDF Tab</span>
              </a>
            </div>
          </motion.section>

          {/* Quick Stats Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="li-card p-5 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#EDF3F8] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#0A66C2]" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[#191919] leading-none">
                      {stat.value}
                    </div>
                    <div className="text-xs text-[#5E5E5E] font-medium mt-1">
                      {stat.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Two-Column Sidebar + High-Res Document Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Sidebar */}
            <div className="lg:col-span-4 space-y-5">
              <div className="li-card p-5 space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#5E5E5E]">
                  Key Credentials
                </h2>
                <div className="space-y-2.5">
                  {quickInfo.map((info, idx) => {
                    const Icon = info.icon;
                    return (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-[#F8F7F4] border border-[#191919]/06 space-y-0.5"
                      >
                        <div className="flex items-center gap-1.5 text-[11px] text-[#0A66C2] font-semibold">
                          <Icon className="w-3.5 h-3.5" />
                          <span>{info.label}</span>
                        </div>
                        <div className="text-sm font-bold text-[#191919]">
                          {info.value}
                        </div>
                        <div className="text-xs text-[#5E5E5E]">
                          {info.detail}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="li-card p-5 space-y-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#5E5E5E]">
                  Technical Proficiency
                </h2>
                <div className="space-y-3.5">
                  {skillGauges.map((skill, idx) => {
                    const Icon = skill.icon;
                    return (
                      <div key={idx} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[#191919] font-semibold flex items-center gap-1.5">
                            <Icon className="w-3.5 h-3.5 text-[#0A66C2]" />
                            {skill.name}
                          </span>
                          <span className="font-mono text-[#0A66C2] font-bold">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-[#EDF3F8] rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, delay: idx * 0.08 }}
                            className="h-full bg-[#0A66C2] rounded-full"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Resume Document Viewer */}
            <div className="lg:col-span-8">
              <div className="li-card p-4 sm:p-6 space-y-4 group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#EDF3F8] text-[#0A66C2]">
                      Official Document Preview
                    </span>
                    <span className="text-xs text-[#5E5E5E]">PDF · 2026</span>
                  </div>

                  <a
                    href={pdfFile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A66C2] hover:underline"
                  >
                    <span>Open Full Screen</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="relative rounded-xl overflow-hidden border border-[#191919]/12 bg-[#F8F7F4]">
                  <img
                    src={require("../photos/resume.png")}
                    alt="Ashmeet Singh Renu Official Resume"
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-[#191919]/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <a
                      href={pdfFile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-full bg-[#0A66C2] text-white font-semibold text-xs shadow-lg flex items-center gap-1.5 hover:bg-[#004182] transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      <span>View Full PDF</span>
                    </a>
                    <a
                      href={pdfFile}
                      download="Ashmeet_Singh_Renu_Resume.pdf"
                      className="px-5 py-2.5 rounded-full bg-white text-[#191919] font-semibold text-xs shadow-lg flex items-center gap-1.5 hover:bg-[#F4F2EE] transition-colors"
                    >
                      <Download className="w-4 h-4 text-[#0A66C2]" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Resume;
