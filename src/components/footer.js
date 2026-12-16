// client/src/components/footer.js
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Github,
  Linkedin,
  Instagram,
  Mail,
  ChevronUp,
  Copy,
  Check,
  ArrowUpRight,
  MapPin,
  Lock
} from "lucide-react";
import { personalInfo } from "../data/portfolioData";

const Footer = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { name: "Profile", path: "/home" },
    { name: "Projects", path: "/projects" },
    { name: "Credentials", path: "/certificates" },
    { name: "Resume", path: "/resume" },
    { name: "Personal Details", path: "/personal-login", isPrivate: true }
  ];

  const socialLinks = [
    { name: "LinkedIn", url: personalInfo.socials.linkedin, icon: Linkedin },
    { name: "GitHub", url: personalInfo.socials.github, icon: Github },
    { name: "Instagram", url: personalInfo.socials.instagram, icon: Instagram },
    { name: "Email", url: personalInfo.socials.email, icon: Mail }
  ];

  return (
    <footer className="relative bg-white border-t border-[#191919]/10 pt-14 pb-10 text-[#191919] font-interTight">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
        {/* Executive Connect CTA Card */}
        <div className="mb-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#F4F2EE] via-[#EDF3F8]/60 to-white border border-[#0A66C2]/15 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F4EA] text-[#057642] text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#057642] animate-pulse" />
              <span>Open to Full-Time Roles, Internships & Freelance Builds</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#191919]">
              Ready to build your next scalable web platform?
            </h2>
            <p className="text-[#5E5E5E] text-sm leading-relaxed">
              Let's connect on full-stack engineering roles, MERN/TypeScript architecture, or commercial web delivery.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white font-semibold text-sm transition-colors shadow-sm"
            >
              <Mail className="w-4 h-4" />
              <span>Message / Email</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#EDF3F8] text-[#0A66C2] border border-[#0A66C2] text-sm font-semibold transition-colors"
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#057642]" />
                  <span className="text-[#057642]">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-[#191919]/10">
          {/* Identity */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#0A66C2] flex items-center justify-center shadow-sm">
                <span className="font-extrabold text-white text-sm">AS</span>
              </div>
              <div>
                <h3 className="font-bold text-base text-[#191919]">
                  {personalInfo.fullName || personalInfo.name}
                </h3>
                <p className="text-xs text-[#5E5E5E]">
                  Software Developer · MERN & TypeScript
                </p>
              </div>
            </div>

            <p className="text-[#5E5E5E] text-sm max-w-md leading-relaxed">
              Full-Stack Software Engineer building production web applications, commercial client websites, and clean REST architectures.
            </p>

            <div className="flex items-center gap-1.5 text-xs text-[#5E5E5E]">
              <MapPin className="w-3.5 h-3.5 text-[#0A66C2]" />
              <span>{personalInfo.location}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#191919]">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              {navLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-[#5E5E5E] hover:text-[#0A66C2] transition-colors inline-flex items-center gap-1.5 font-medium"
                  >
                    <span>{item.name}</span>
                    {item.isPrivate && <Lock className="w-3 h-3 text-[#0A66C2]" />}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#191919]">
              Connect
            </h4>
            <ul className="space-y-2 text-sm">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <li key={social.name}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#5E5E5E] hover:text-[#0A66C2] transition-colors font-medium group"
                    >
                      <Icon className="w-4 h-4" />
                      <span>{social.name}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-50 group-hover:opacity-100" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Top Button */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5E5E5E]">
          <p>
            © {new Date().getFullYear()} {personalInfo.fullName || personalInfo.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F4F2EE] hover:bg-[#EDF3F8] text-[#191919] hover:text-[#0A66C2] font-semibold transition-colors"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ChevronUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
