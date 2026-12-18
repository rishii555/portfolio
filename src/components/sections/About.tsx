"use client";

import React from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personalInfo } from "@/data/portfolio";

export function About() {
  const coursework = [
    "C++ & Data Structures",
    "Database Management Systems",
    "Operating Systems",
    "Java & OOP",
    "Next.js & TypeScript",
  ];

  return (
    <section
      id="about"
      className="py-16 md:py-24 bg-[#F5F1EA] border-b border-[#252722]/10"
      aria-label="About Rishi Kumar"
    >
      <Container>
        <SectionHeading
          number="02 · About"
          title="The person behind the work"
          subtitle="Computer Science undergraduate at Lovely Professional University (9.11 CGPA), focused on building software with clear data models and predictable performance."
          align="split"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-8 border-t border-[#252722]/10">
          {/* Left Column: Tonal-harmonized Portrait & Clean Caption Beneath */}
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-2xl border border-[#252722]/10 bg-[#EAE5DC] p-3">
              <div className="relative rounded-xl overflow-hidden aspect-[4/5] bg-[#DFD8CC]">
                <Image
                  src="/images/rishi.jpg"
                  alt="Portrait of Rishi Kumar"
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="object-cover object-top sepia-[0.14] saturate-[0.85] contrast-[0.98]"
                />
                {/* Soft inner perimeter blend so edges sit smoothly inside the warm card */}
                <div
                  className="pointer-events-none absolute inset-0 shadow-[inset_0_0_24px_rgba(234,229,220,0.45)]"
                  aria-hidden="true"
                />
              </div>

              <div className="pt-3 flex items-center justify-between gap-2 text-xs font-mono">
                <span className="text-[#252722] font-medium">{personalInfo.name}</span>
                <span className="text-[#666459] tabular-nums">
                  {personalInfo.cgpa} CGPA · LPU
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {coursework.map((item) => (
                <span
                  key={item}
                  className="font-mono text-xs px-2.5 py-1 rounded-md bg-[#EAE5DC] text-[#57554B] border border-[#252722]/10"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Consistent First-Person Engineering Narrative */}
          <div className="lg:col-span-8 space-y-6 text-[#57554B] text-base leading-relaxed">
            <h3 className="text-xl sm:text-2xl font-medium text-[#252722] tracking-[-0.015em] leading-snug">
              I build systems on clear invariants and strict data integrity rather than surface complexity
            </h3>

            <p>
              Over the past three years I have worked across systems programming, backend API design, and full-stack product engineering — shipping multi-tenant accounting software (Elvora), campus utility tools (Smart Campus), and algorithmic practice tooling (Code Arena).
            </p>

            <p>
              Starting in C++ and Java gave me a grounding in memory layout, asymptotic complexity, and relational normalization. I carry those same habits into Next.js, Node.js, and MongoDB/PostgreSQL applications where predictable latency and schema discipline matter.
            </p>

            <p>
              Academically, I hold a verified <strong className="font-medium text-[#252722] tabular-nums">9.11 CGPA</strong> at Lovely Professional University with Grade &apos;O&apos; marks in Python, Advanced Web Development, DBMS, Operating Systems, and Java Programming.
            </p>

            <div className="pt-6 border-t border-[#252722]/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#EAE5DC] border border-[#252722]/10">
                <span className="font-mono text-xs text-[#666459] block mb-1">
                  Academic standing
                </span>
                <span className="text-base font-medium text-[#252722] tabular-nums">
                  Top decile · 9.11 / 10.0 CGPA
                </span>
              </div>
              <div className="p-4 rounded-xl bg-[#EAE5DC] border border-[#252722]/10">
                <span className="font-mono text-xs text-[#666459] block mb-1">
                  Engineering focus
                </span>
                <span className="text-base font-medium text-[#252722]">
                  Systems, backends &amp; full-stack
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
