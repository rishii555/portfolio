"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { personalInfo } from "@/data/portfolio";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Download, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#projects" },
  { label: "Profiles", href: "#profiles" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      if (window.scrollY < 80) {
        setActiveSection("about");
        return;
      }

      const sectionIds = ["about", "skills", "projects", "profiles", "contact"];
      const scrollPosition = window.scrollY + 120;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace("#", "");
    setActiveSection(targetId);

    if (targetId === "about" || targetId === "hero") {
      setActiveSection("about");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const navOffset = 64;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled
          ? "bg-[#EAE5DC]/95 backdrop-blur-sm border-[#252722]/12"
          : "bg-[#EAE5DC] border-[#252722]/8"
      }`}
    >
      <Container>
        <div className="h-16 flex items-center justify-between gap-4">
          {/* Wordmark */}
          <Link
            href="#about"
            onClick={(e) => scrollToSection(e, "#about")}
            className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8E563B] rounded-md py-1"
            aria-label="Rishi Kumar — Home"
          >
            <span className="text-base font-medium tracking-tight text-[#252722]">
              {personalInfo.name}
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className={`h-9 px-3 rounded-lg inline-flex items-center text-sm transition-[color,background-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "text-[#252722] font-medium bg-[#F5F1EA]"
                      : "text-[#57554B] hover:text-[#252722] hover:bg-[#F5F1EA]/60"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Primary Header Action */}
          <div className="flex items-center gap-2">
            <Button
              as="a"
              href={personalInfo.resumePath}
              download="Rishi_Kumar_Resume.pdf"
              variant="terracotta"
              size="sm"
              aria-label="Download Resume PDF"
            >
              <Download className="w-4 h-4" strokeWidth={1.5} />
              <span>Resume</span>
            </Button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#252722] hover:bg-[#F5F1EA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8E563B]"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" strokeWidth={1.5} />
              ) : (
                <Menu className="w-4 h-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#252722]/10 bg-[#F5F1EA]">
          <Container>
            <nav className="py-3 flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.replace("#", "");
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className={`h-10 px-3 rounded-lg flex items-center text-sm transition-colors duration-150 ${
                      isActive
                        ? "text-[#252722] bg-[#EAE5DC] font-medium"
                        : "text-[#57554B] hover:text-[#252722] hover:bg-[#EAE5DC]/60"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
