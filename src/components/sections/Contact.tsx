"use client";

import React, { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { personalInfo } from "@/data/portfolio";
import { Mail, Download, Copy, Check, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="py-16 md:py-24 bg-[#252722] text-[#F5F1EA]"
      aria-label="Get In Touch"
    >
      <Container size="narrow">
        <SectionHeading
          number="05 · Get in touch"
          title="Let's work together"
          subtitle="Open to software engineering internships, SDE graduate roles, and backend or full-stack collaborations."
          align="split"
          theme="dark"
        />

        <Card
          variant="dark"
          className="p-6 sm:p-8"
        >
          <div className="space-y-6">
            {/* Static Availability Line */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#252722] border border-[#F5F1EA]/10 text-[#C4BCAF] font-mono text-xs">
              <span className="w-2 h-2 rounded-full bg-[#C98A6B]" aria-hidden="true" />
              <span>{personalInfo.availability}</span>
            </div>

            {/* Email Copy & Compose Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 bg-[#252722] rounded-xl border border-[#F5F1EA]/10">
              <div className="flex items-center gap-3 px-2 text-[#F5F1EA] font-mono text-sm min-w-0">
                <Mail className="w-4 h-4 text-[#C98A6B] shrink-0" strokeWidth={1.5} />
                <span className="truncate">{personalInfo.email}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Button
                  variant="dark-secondary"
                  size="sm"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#4cc38a]" strokeWidth={1.5} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" strokeWidth={1.5} />
                      <span>Copy</span>
                    </>
                  )}
                </Button>

                <Button
                  as="a"
                  href={personalInfo.socials.email}
                  variant="terracotta"
                  size="sm"
                  aria-label="Compose email"
                >
                  <span>Compose</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                </Button>
              </div>
            </div>

            {/* Direct Profile Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl bg-[#252722] border border-[#F5F1EA]/10 hover:border-[#F5F1EA]/25 transition-colors duration-150"
              >
                <div className="flex items-center gap-3">
                  <LinkedinIcon className="w-4 h-4 text-[#C4BCAF]" />
                  <div>
                    <span className="text-sm font-medium text-[#F5F1EA] block">LinkedIn</span>
                    <span className="text-xs font-mono text-[#A69F93]">/in/rishii555</span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A69F93]" strokeWidth={1.5} />
              </a>

              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl bg-[#252722] border border-[#F5F1EA]/10 hover:border-[#F5F1EA]/25 transition-colors duration-150"
              >
                <div className="flex items-center gap-3">
                  <GithubIcon className="w-4 h-4 text-[#C4BCAF]" />
                  <div>
                    <span className="text-sm font-medium text-[#F5F1EA] block">GitHub</span>
                    <span className="text-xs font-mono text-[#A69F93]">@rishii555</span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A69F93]" strokeWidth={1.5} />
              </a>
            </div>

            {/* Credentials & Resume Bar */}
            <div className="pt-6 border-t border-[#F5F1EA]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-sm font-medium text-[#F5F1EA] block">
                  Resume &amp; credentials
                </span>
                <span className="text-xs text-[#C4BCAF]">
                  Download my latest resume PDF and explore project source code.
                </span>
              </div>

              <Button
                as="a"
                href={personalInfo.resumePath}
                download="Rishi_Kumar_Resume.pdf"
                variant="terracotta"
                size="md"
              >
                <Download className="w-4 h-4" strokeWidth={1.5} />
                <span>Download resume</span>
              </Button>
            </div>
          </div>
        </Card>
      </Container>
    </section>
  );
}
