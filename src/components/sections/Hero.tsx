"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { personalInfo } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Download, ArrowDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from "@/components/ui/Icons";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
const ROLES = ["Software Development Engineer", "Full-Stack Developer"];

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(ROLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayedText("Software Development Engineer & Full-Stack Developer");
      return;
    }

    const currentRole = ROLES[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    } else {
      const speed = isDeleting ? 35 : 65;
      timeout = setTimeout(() => {
        setDisplayedText((prev) =>
          isDeleting
            ? currentRole.slice(0, prev.length - 1)
            : currentRole.slice(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex, shouldReduceMotion]);

  const containerVariants: Variants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 1, y: shouldReduceMotion ? 0 : 6 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.35,
        ease: EASE_EDITORIAL,
      },
    },
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const offset = 64;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="about"
      className="relative min-h-[calc(100dvh-64px)] flex flex-col justify-between pt-8 pb-8 md:pt-12 md:pb-12 bg-[#EAE5DC] border-b border-[#252722]/10"
      aria-label="Introduction and About"
    >
      <Container className="flex-1 flex flex-col justify-between">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex-1 flex flex-col justify-between gap-8"
        >
          {/* Top Metadata Strip */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#252722]/10"
          >
            <span className="font-mono text-xs font-medium text-[#8E563B] tabular-nums">
              01 · Introduction
            </span>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#57554B]">
              <span className="w-2 h-2 rounded-full bg-[#8E563B]" aria-hidden="true" />
              <span>{personalInfo.availability}</span>
            </div>
          </motion.div>

          {/* Main Split: Left = Circular Portrait, Right = Simple Direct Intro */}
          <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center py-4">
            {/* Left Column: Circular Portrait */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-5 flex justify-center lg:justify-start"
            >
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[360px] lg:h-[360px] rounded-full p-2 bg-[#F5F1EA] border-2 border-[#8E563B]/45 shadow-editorial-card">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-[#F5F1EA]">
                  <Image
                    src="/images/rishi.jpg"
                    alt="Rishi Kumar"
                    fill
                    priority
                    sizes="(max-width: 768px) 280px, 360px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </motion.div>

            {/* Right Column: Clean Greeting, Role, Simple Bio & CTAs */}
            <motion.div variants={itemVariants} className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <p className="text-xl sm:text-2xl font-medium text-[#57554B]">
                  Hi, I am
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-semibold text-[#252722] tracking-[-0.03em] leading-[1.06]">
                  {personalInfo.name}
                </h1>
                <p className="text-xl sm:text-2xl font-medium text-[#252722] pt-1 min-h-[2rem]">
                  I am a{" "}
                  <span className="text-[#8E563B]">
                    {displayedText}
                  </span>
                  {!shouldReduceMotion && (
                    <span
                      className="inline-block w-[2px] h-[1.1em] bg-[#8E563B] ml-1 align-middle animate-pulse"
                      aria-hidden="true"
                    />
                  )}
                </p>
              </div>

              <p className="text-base sm:text-lg text-[#57554B] leading-[1.65] max-w-xl">
                {personalInfo.bio}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  as="a"
                  href={personalInfo.resumePath}
                  download="Rishi_Kumar_Resume.pdf"
                  variant="terracotta"
                  size="md"
                >
                  <Download className="w-4 h-4" strokeWidth={1.5} />
                  <span>Download CV</span>
                </Button>

                <Button
                  as="a"
                  href="#projects"
                  onClick={(e) => scrollToSection(e, "projects")}
                  variant="secondary"
                  size="md"
                >
                  <span>Explore work</span>
                  <ArrowDown className="w-4 h-4" strokeWidth={1.5} />
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Bottom Strip: Direct Profiles & Scroll Cue */}
          <motion.div
            variants={itemVariants}
            className="pt-6 border-t border-[#252722]/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#57554B]"
          >
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#252722] transition-colors duration-150 inline-flex items-center gap-2"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#252722] transition-colors duration-150 inline-flex items-center gap-2"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={personalInfo.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#252722] transition-colors duration-150 inline-flex items-center gap-2"
              >
                <LeetCodeIcon className="w-4 h-4" />
                <span>LeetCode</span>
              </a>
              <a
                href={personalInfo.socials.email}
                className="hover:text-[#252722] transition-colors duration-150 inline-flex items-center gap-2"
              >
                <Mail className="w-4 h-4" strokeWidth={1.5} />
                <span>Email</span>
              </a>
            </div>

            <a
              href="#skills"
              onClick={(e) => scrollToSection(e, "skills")}
              className="inline-flex items-center gap-2 text-[#57554B] hover:text-[#252722] transition-colors duration-150"
              aria-label="Scroll to Skills section"
            >
              <span>Scroll to skills</span>
              <ArrowDown className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
