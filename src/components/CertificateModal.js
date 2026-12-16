// client/src/components/CertificateModal.js
import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, ExternalLink, ChevronLeft, ChevronRight, Award, Calendar, CheckCircle } from "lucide-react";

const CertificateModal = ({ certificate, certificatesList = [], onSelectIndex, onClose }) => {
  const currentIndex = certificatesList.findIndex((c) => c.id === certificate?.id);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && currentIndex > 0) {
        onSelectIndex(currentIndex - 1);
      }
      if (e.key === "ArrowRight" && currentIndex < certificatesList.length - 1) {
        onSelectIndex(currentIndex + 1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [currentIndex, certificatesList, onSelectIndex, onClose]);

  if (!certificate) return null;

  const handlePrev = (e) => {
    e.stopPropagation();
    if (currentIndex > 0) onSelectIndex(currentIndex - 1);
    else onSelectIndex(certificatesList.length - 1);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    if (currentIndex < certificatesList.length - 1) onSelectIndex(currentIndex + 1);
    else onSelectIndex(0);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#0D0D0C]/75 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="relative w-full max-w-4xl max-h-[92vh] overflow-hidden bg-white border border-[#191919]/12 rounded-2xl shadow-2xl z-10 flex flex-col text-[#191919]"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-xl border-b border-[#191919]/10 shrink-0">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[#EDF3F8] text-[#0A66C2] border border-[#0A66C2]/20 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" />
                {certificate.issuer}
              </span>
              <span className="text-xs text-[#5E5E5E] flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {certificate.date}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {certificatesList.length > 1 && (
                <span className="text-xs text-[#5E5E5E] mr-2">
                  {currentIndex + 1} of {certificatesList.length}
                </span>
              )}
              <button
                onClick={onClose}
                className="p-2 rounded-full text-[#5E5E5E] hover:text-[#191919] hover:bg-[#F4F2EE] transition-colors"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Image & Navigation area */}
          <div className="relative flex-1 bg-[#F4F2EE] overflow-y-auto p-4 md:p-6 flex items-center justify-center">
            {certificatesList.length > 1 && (
              <>
                <button
                  onClick={handlePrev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-white text-[#191919] border border-[#191919]/15 hover:bg-[#0A66C2] hover:text-white transition-all shadow-md"
                  aria-label="Previous certificate"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-white text-[#191919] border border-[#191919]/15 hover:bg-[#0A66C2] hover:text-white transition-all shadow-md"
                  aria-label="Next certificate"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div className="relative max-w-full max-h-[60vh] rounded-xl overflow-hidden border border-[#191919]/10 shadow-md bg-white">
              <img
                src={certificate.image}
                alt={certificate.title}
                className="w-full h-auto max-h-[55vh] object-contain"
              />
            </div>
          </div>

          {/* Footer Details & Actions */}
          <div className="px-6 py-5 bg-white border-t border-[#191919]/10 shrink-0 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg md:text-xl font-bold tracking-tight text-[#191919]">
                  {certificate.title}
                </h3>
                <p className="text-xs md:text-sm text-[#5E5E5E] mt-0.5">
                  Verified credential issued by <span className="text-[#0A66C2] font-semibold">{certificate.issuer}</span>
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                {certificate.pdf && (
                  <a
                    href={certificate.pdf}
                    download
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white font-semibold text-xs md:text-sm shadow-sm transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download PDF
                  </a>
                )}
                {certificate.pdf && (
                  <a
                    href={certificate.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#EDF3F8] text-[#0A66C2] border border-[#0A66C2] text-xs md:text-sm font-semibold transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View Online
                  </a>
                )}
              </div>
            </div>

            {certificate.skillsLearned && certificate.skillsLearned.length > 0 && (
              <div className="pt-2 border-t border-[#191919]/08 flex flex-wrap items-center gap-2">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#5E5E5E]">Validated Skills:</span>
                {certificate.skillsLearned.map((s, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#EDF3F8] text-[#0A66C2]"
                  >
                    <CheckCircle className="w-3 h-3 text-[#057642]" />
                    {s}
                  </span>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CertificateModal;
