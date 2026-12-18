"use client";

import React from "react";
import { personalInfo } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from "@/components/ui/Icons";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    document.documentElement.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="border-t border-[#F5F1EA]/10 bg-[#252722] py-12 text-sm text-[#C4BCAF]">
      <Container>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8 border-b border-[#F5F1EA]/10">
          <div>
            <span className="text-base font-medium text-[#F5F1EA] block">
              {personalInfo.name}
            </span>
            <p className="text-[#A69F93] text-sm mt-1">
              Computer Science Engineering · {personalInfo.university}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#C4BCAF] hover:text-[#F5F1EA] hover:bg-[#2B2D27] transition-colors duration-150"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#C4BCAF] hover:text-[#F5F1EA] hover:bg-[#2B2D27] transition-colors duration-150"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#C4BCAF] hover:text-[#F5F1EA] hover:bg-[#2B2D27] transition-colors duration-150"
              aria-label="LeetCode Profile"
            >
              <LeetCodeIcon className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.socials.email}
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#C4BCAF] hover:text-[#F5F1EA] hover:bg-[#2B2D27] transition-colors duration-150"
              aria-label="Email Rishi Kumar"
            >
              <Mail className="w-4 h-4" strokeWidth={1.5} />
            </a>

            <button
              onClick={scrollToTop}
              type="button"
              className="ml-2 h-9 px-3 inline-flex items-center gap-2 text-xs font-mono text-[#F5F1EA] hover:bg-[#353830] rounded-lg bg-[#2B2D27] border border-[#F5F1EA]/12 transition-colors duration-150 whitespace-nowrap"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs font-mono text-[#A69F93] gap-2 tabular-nums">
          <p>© {currentYear} {personalInfo.name}</p>
          <p>{personalInfo.location}</p>
        </div>
      </Container>
    </footer>
  );
}
