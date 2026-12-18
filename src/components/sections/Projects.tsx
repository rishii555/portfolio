"use client";

import React from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { projects } from "@/data/portfolio";
import {
  ElvoraCasePreview,
  SmartCampusPreview,
  CodeArenaPreview,
  TechPulsePreview,
} from "@/components/visuals/ProjectPreviews";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

export function Projects() {
  const renderProjectPreview = (id: string, theme: "dark" | "light") => {
    switch (id) {
      case "elvora":
        return <ElvoraCasePreview theme={theme} />;
      case "smart-campus":
        return <SmartCampusPreview theme={theme} />;
      case "code-arena":
        return <CodeArenaPreview theme={theme} />;
      case "techpulse":
        return <TechPulsePreview theme={theme} />;
      default:
        return <ElvoraCasePreview theme={theme} />;
    }
  };

  return (
    <section
      id="projects"
      className="py-16 md:py-24 bg-[#EAE5DC] border-b border-[#252722]/10"
      aria-label="Selected Work"
    >
      <Container>
        <SectionHeading
          number="03 · Selected work"
          title="Projects built for real constraints"
          subtitle="Production-oriented SaaS systems, algorithmic tooling, and campus utilities designed around schema integrity and clear contracts."
          align="split"
        />

        {/* Alternating Showcase Cards */}
        <div className="space-y-8">
          {projects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            const isDarkCard = idx % 2 === 0;
            const theme = isDarkCard ? "dark" : "light";

            return (
              <article
                key={project.id}
                className={`rounded-2xl border overflow-hidden ${
                  isDarkCard
                    ? "bg-[#252722] border-[#F5F1EA]/10 text-[#F5F1EA]"
                    : "bg-[#F5F1EA] border-[#252722]/10 text-[#252722]"
                }`}
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 ${
                    isReversed ? "lg:grid-flow-dense" : ""
                  }`}
                >
                  {/* Coded System Preview (6 cols) */}
                  <div className={`lg:col-span-6 ${isReversed ? "lg:col-start-7" : ""}`}>
                    {renderProjectPreview(project.id, theme)}
                  </div>

                  {/* Project Narrative & Architecture (6 cols) */}
                  <div
                    className={`lg:col-span-6 flex flex-col justify-center space-y-4 ${
                      isReversed ? "lg:col-start-1" : ""
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`font-mono text-xs px-2.5 py-1 rounded-md border ${
                          isDarkCard
                            ? "bg-[#2B2D27] text-[#C4BCAF] border-[#F5F1EA]/10"
                            : "bg-[#EAE5DC] text-[#57554B] border-[#252722]/10"
                        }`}
                      >
                        {project.category}
                      </span>
                      {project.featured && (
                        <span
                          className={`font-mono text-xs px-2.5 py-1 rounded-md ${
                            isDarkCard
                              ? "bg-[#C98A6B]/15 text-[#C98A6B]"
                              : "bg-[#8E563B]/10 text-[#8E563B]"
                          }`}
                        >
                          Featured
                        </span>
                      )}
                      {project.metrics && (
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isDarkCard ? "text-[#A69F93]" : "text-[#666459]"
                          }`}
                        >
                          {project.metrics}
                        </span>
                      )}
                    </div>

                    <div>
                      <h3
                        className={`text-2xl sm:text-3xl font-medium tracking-[-0.02em] ${
                          isDarkCard ? "text-[#F5F1EA]" : "text-[#252722]"
                        }`}
                      >
                        {project.title}
                      </h3>
                      <p
                        className={`font-mono text-xs mt-1 ${
                          isDarkCard ? "text-[#C98A6B]" : "text-[#8E563B]"
                        }`}
                      >
                        {project.tagline}
                      </p>
                    </div>

                    <p
                      className={`text-sm leading-relaxed ${
                        isDarkCard ? "text-[#C4BCAF]" : "text-[#57554B]"
                      }`}
                    >
                      {project.description}
                    </p>

                    {/* Problem Solved Callout */}
                    <div
                      className={`p-4 rounded-xl border text-xs leading-relaxed ${
                        isDarkCard
                          ? "bg-[#2B2D27] border-[#F5F1EA]/10 text-[#C4BCAF]"
                          : "bg-[#EAE5DC] border-[#252722]/10 text-[#57554B]"
                      }`}
                    >
                      <span
                        className={`font-medium block mb-1 font-mono ${
                          isDarkCard ? "text-[#C98A6B]" : "text-[#8E563B]"
                        }`}
                      >
                        Problem solved
                      </span>
                      <p>{project.problemSolved}</p>
                    </div>

                    {/* Architecture Details */}
                    <ul
                      className={`space-y-1.5 text-xs ${
                        isDarkCard ? "text-[#C4BCAF]" : "text-[#57554B]"
                      }`}
                    >
                      {project.features.slice(0, 3).map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2">
                          <span
                            className={`font-mono ${
                              isDarkCard ? "text-[#C98A6B]" : "text-[#8E563B]"
                            }`}
                            aria-hidden="true"
                          >
                            —
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Stack Tags */}
                    <div className="pt-1 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className={`text-xs font-mono px-2.5 py-1 rounded-md border ${
                            isDarkCard
                              ? "bg-[#1D1E1A] text-[#C4BCAF] border-[#F5F1EA]/10"
                              : "bg-[#EAE5DC] text-[#57554B] border-[#252722]/10"
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Button
                        as="a"
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant={isDarkCard ? "terracotta" : "primary"}
                        size="sm"
                      >
                        <GithubIcon className="w-4 h-4" />
                        <span>Source code</span>
                      </Button>

                      {project.liveUrl && (
                        <Button
                          as="a"
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant={isDarkCard ? "dark-secondary" : "secondary"}
                          size="sm"
                        >
                          <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
                          <span>Live demo</span>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
