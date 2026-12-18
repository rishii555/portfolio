"use client";

import React, { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { skillCategories } from "@/data/portfolio";

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", ...skillCategories.map((c) => c.title)];

  const displayedCategories =
    activeCategory === "All"
      ? skillCategories
      : skillCategories.filter((c) => c.title === activeCategory);

  return (
    <section
      id="skills"
      className="py-16 md:py-24 bg-[#F5F1EA] border-b border-[#252722]/10"
      aria-label="Technical Expertise"
    >
      <Container>
        <SectionHeading
          number="02 · Technical expertise"
          title="Technical skills"
          subtitle="Core languages, computer science foundations, backend systems, and developer tooling applied across shipped software."
          align="split"
        />

        {/* Quiet Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8 pb-4 border-b border-[#252722]/10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`h-9 px-3 text-xs font-mono rounded-lg border transition-[color,background-color,border-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                activeCategory === cat
                  ? "bg-[#252722] text-[#F5F1EA] border-[#252722]"
                  : "bg-[#EAE5DC] text-[#57554B] border-[#252722]/10 hover:border-[#252722]/25 hover:text-[#252722]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 2-Column Editorial Spec Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayedCategories.map((category) => (
            <Card key={category.title} variant="sand" className="flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-medium text-[#252722] tracking-tight">
                  {category.title}
                </h3>
                <p className="text-sm text-[#57554B] mt-1 mb-5 leading-relaxed">
                  {category.description}
                </p>

                <div className="divide-y divide-[#252722]/8 border-t border-[#252722]/8">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="py-2.5 flex items-baseline justify-between gap-4"
                    >
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-[#252722]">
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            skill.highlight ? "bg-[#8E563B]" : "bg-[#252722]/25"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{skill.name}</span>
                      </span>
                      {skill.level && (
                        <span className="font-mono text-xs text-[#666459] text-right">
                          {skill.level}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
