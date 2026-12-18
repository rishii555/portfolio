"use client";

import React from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { achievements } from "@/data/portfolio";

export function Achievements() {
  return (
    <section
      id="achievements"
      className="py-16 md:py-24 bg-[#EAE5DC] border-b border-[#252722]/10"
      aria-label="Credentials and Honors"
    >
      <Container>
        <SectionHeading
          number="05 · Credentials & honors"
          title="Verifiable academic honors and certifications"
          subtitle="University performance at Lovely Professional University (Registration #12408074) alongside verified coursework in DBMS and C++."
          align="split"
        />

        {/* Varied 6-Column Grid: 2 Primary Academic Honors (3 cols each) + 3 Certifications (2 cols each) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {achievements.map((item, idx) => {
            const colSpan = idx < 2 ? "lg:col-span-3" : "lg:col-span-2";

            return (
              <Card
                key={item.id}
                variant="cream"
                className={`flex flex-col justify-between h-full ${colSpan}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-mono text-xs text-[#666459] tabular-nums">
                      {item.period}
                    </span>
                    {item.badge && (
                      <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-[#EAE5DC] text-[#252722] border border-[#252722]/10 tabular-nums whitespace-nowrap">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-medium text-[#252722] tracking-tight mb-1 leading-snug">
                    {item.title}
                  </h3>

                  <p className="font-mono text-xs text-[#666459] mb-3">
                    {item.organization}
                  </p>

                  <p className="text-sm text-[#57554B] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-[#252722]/8 flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-[#252722] font-medium">Verified</span>
                  <span className="text-[#8E563B]">{item.highlight}</span>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
