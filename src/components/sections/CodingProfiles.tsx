"use client";

import React from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { codingProfiles } from "@/data/portfolio";
import { Award, ArrowUpRight } from "lucide-react";
import { GithubIcon, LeetCodeIcon } from "@/components/ui/Icons";

export function CodingProfiles() {
  const getPlatformIcon = (iconName: string) => {
    switch (iconName) {
      case "github":
        return <GithubIcon className="w-4 h-4" />;
      case "code":
        return <LeetCodeIcon className="w-4 h-4" />;
      case "award":
      default:
        return <Award className="w-4 h-4" strokeWidth={1.5} />;
    }
  };

  return (
    <section
      id="profiles"
      className="py-16 md:py-24 bg-[#F5F1EA] border-b border-[#252722]/10"
      aria-label="Profiles and Track Record"
    >
      <Container>
        <SectionHeading
          number="04 · Profiles & track record"
          title="Codebases and verified records"
          subtitle="Direct access to public repositories, C++ problem solving on LeetCode, and university transcript details."
          align="split"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {codingProfiles.map((profile) => {
            const isAnchor = profile.profileUrl.startsWith("#");
            return (
              <Card
                key={profile.platform}
                variant="sand"
                hoverEffect={true}
                className="flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="inline-flex items-center gap-2 text-[#252722]">
                      {getPlatformIcon(profile.iconName)}
                      <h3 className="text-lg font-medium tracking-tight">
                        {profile.platform}
                      </h3>
                    </div>
                    <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-[#F5F1EA] text-[#57554B] border border-[#252722]/10 whitespace-nowrap">
                      {profile.badgeText}
                    </span>
                  </div>

                  <span className="font-mono text-xs text-[#666459] block">
                    {profile.username}
                  </span>

                  <div className="mt-4 p-4 rounded-xl bg-[#F5F1EA] border border-[#252722]/8">
                    <span className="font-mono text-xs text-[#666459] block mb-1">
                      {profile.statsTitle}
                    </span>
                    <div className="text-xl font-medium text-[#252722] tabular-nums">
                      {profile.statsValue}
                    </div>
                    {profile.secondaryStats && (
                      <span className="font-mono text-xs text-[#8E563B] mt-1 block">
                        {profile.secondaryStats}
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-5 mt-6 border-t border-[#252722]/8">
                  <a
                    href={profile.profileUrl}
                    target={isAnchor ? undefined : "_blank"}
                    rel={isAnchor ? undefined : "noopener noreferrer"}
                    className="group inline-flex items-center justify-between w-full text-sm font-medium text-[#252722] hover:text-[#8E563B] transition-colors duration-150 whitespace-nowrap"
                  >
                    <span>
                      {isAnchor ? "View credentials" : `Open ${profile.platform}`}
                    </span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  </a>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
