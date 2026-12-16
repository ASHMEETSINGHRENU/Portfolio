// client/src/pages/certificate.js
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Award, Download, Eye } from "lucide-react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CertificateModal from "../components/CertificateModal";
import { certificatesData } from "../data/portfolioData";

const Certificate = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedCert, setSelectedCert] = useState(null);

  const allCertificates = [
    ...certificatesData.global,
    ...certificatesData.professional,
    ...certificatesData.udemy
  ];

  const categories = [
    { id: "all", label: "All Credentials", count: allCertificates.length },
    { id: "global", label: "Global Simulations (Forage)", count: certificatesData.global.length },
    { id: "professional", label: "Professional Certifications", count: certificatesData.professional.length },
    { id: "udemy", label: "Udemy Specializations", count: certificatesData.udemy.length }
  ];

  const displayedCertificates =
    activeCategory === "all"
      ? allCertificates
      : activeCategory === "global"
      ? certificatesData.global
      : activeCategory === "professional"
      ? certificatesData.professional
      : certificatesData.udemy;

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
            className="li-card p-6 sm:p-8"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDF3F8] text-[#0A66C2] text-xs font-semibold">
                  <Award className="w-3.5 h-3.5" />
                  <span>Verified Licenses &amp; Certifications</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#191919]">
                  Licenses &amp; <span className="cobalt-text-gradient">Certifications</span>
                </h1>
                <p className="text-sm text-[#5E5E5E] leading-relaxed">
                  Verified Fortune 500 Forage engineering simulations, full-stack training credentials, and specialized AI &amp; data science certifications.
                </p>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-[#E6F4EA] text-[#057642] text-xs font-bold self-start md:self-auto">
                {allCertificates.length} Verified Credentials
              </span>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-5 mt-5 border-t border-[#191919]/10">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-2 ${
                    activeCategory === cat.id
                      ? "bg-[#057642] text-white shadow-sm"
                      : "bg-[#F4F2EE] text-[#5E5E5E] hover:text-[#191919]"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full ${
                      activeCategory === cat.id
                        ? "bg-white/20 text-white"
                        : "bg-white text-[#5E5E5E]"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              ))}
            </div>
          </motion.section>

          {/* Certificates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayedCertificates.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.3) }}
                className="group li-card li-card-hover overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#F4F2EE] border-b border-[#191919]/08">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-[#191919] shadow-sm truncate">
                        {cert.issuer}
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold text-[#0A66C2] bg-white/95 shadow-sm shrink-0">
                        {cert.date}
                      </span>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[#191919]/35">
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="px-4 py-2 rounded-full bg-[#0A66C2] text-white font-semibold text-xs shadow-lg flex items-center gap-1.5"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Show Credential</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <span className="text-[11px] uppercase tracking-wider text-[#0A66C2] font-bold block">
                      {cert.category}
                    </span>
                    <h2 className="text-base font-bold text-[#191919] group-hover:text-[#0A66C2] transition-colors leading-snug">
                      {cert.title}
                    </h2>

                    {cert.skillsLearned && cert.skillsLearned.length > 0 && (
                      <div className="pt-1 flex flex-wrap gap-1.5">
                        {cert.skillsLearned.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="text-[10.5px] px-2.5 py-0.5 rounded-full bg-[#EDF3F8] text-[#0A66C2] font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-5 pt-0 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="flex-1 py-2 px-4 rounded-full bg-[#EDF3F8] hover:bg-[#0A66C2] text-[#0A66C2] hover:text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Inspect</span>
                  </button>

                  {cert.pdf && (
                    <a
                      href={cert.pdf}
                      download
                      className="py-2 px-4 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
                      aria-label="Download Certificate PDF"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>PDF</span>
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      {selectedCert && (
        <CertificateModal
          certificate={selectedCert}
          certificatesList={displayedCertificates}
          onSelectIndex={(index) => setSelectedCert(displayedCertificates[index])}
          onClose={() => setSelectedCert(null)}
        />
      )}

      <Footer />
    </div>
  );
};

export default Certificate;
