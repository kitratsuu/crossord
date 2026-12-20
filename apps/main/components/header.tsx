"use client";

import { Logo } from "@/components/logo";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { contact } from "@/lib/site";

const services = [
  {
    href: "/services/web-development",
    title: "Web Development",
    description: "Websites, portals, SaaS platforms and web applications.",
  },
  {
    href: "/services/mobile-app-development",
    title: "Mobile App Development",
    description: "Native and cross-platform iOS and Android applications.",
  },
  {
    href: "/services/ui-ux-design",
    title: "UI/UX Design",
    description: "Interfaces, wireframes, prototypes and design systems.",
  },
  {
    href: "/services/ecommerce-development",
    title: "E-Commerce Solutions",
    description: "Online stores, payments, inventory and order management.",
  },
  {
    href: "/services/custom-software",
    title: "Custom Software",
    description: "ERP, CRM and tailored business software.",
  },
  {
    href: "/services/ai-solutions",
    title: "AI & Automation",
    description: "AI agents, automation and intelligent applications.",
  },
  {
    href: "/services/game-development",
    title: "Game Development",
    description: "2D, 3D, multiplayer and interactive experiences.",
  },
  {
    href: "/services/cloud-devops",
    title: "Cloud & DevOps",
    description: "Cloud infrastructure, Docker, CI/CD and monitoring.",
  },
  {
    href: "/services/api-development",
    title: "API Development & Integration",
    description: "REST APIs, integrations and microservices.",
  },
  {
    href: "/services/seo-marketing",
    title: "SEO & Digital Marketing",
    description: "SEO, GEO, content strategy and analytics.",
  },
  {
    href: "/services/maintenance",
    title: "Support & Maintenance",
    description: "Updates, optimization and technical support.",
  },
];

export default function Header() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const servicesRef = useRef<HTMLDivElement>(null);

  // Close desktop dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        servicesRef.current &&
        !servicesRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  function closeMobileMenu() {
    setMobileOpen(false);
    setMobileServicesOpen(false);
  }

  return (
    <>
      {/* HEADER */}
      <header className="fixed inset-x-0 top-0 z-[100]">
        <div className="mx-auto px-4 py-3 sm:px-6 lg:px-8">
          <div
            className="
              relative mx-auto flex h-14 max-w-6xl items-center justify-between
              rounded-2xl border border-fg/10
              bg-canvas/60
              px-4
              shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.06)]
              backdrop-blur-xl backdrop-saturate-150
              sm:px-5
            "
          >
            {/* LOGO */}
            <Link
              href="/"
              className="flex items-center gap-3"
              onClick={closeMobileMenu}
            >
              <Logo />
            </Link>

            {/* DESKTOP NAV */}
            <nav className="hidden items-center gap-1 md:flex">
              <NavLink href="/">Home</NavLink>

              {/* SERVICES */}
              <div ref={servicesRef} className="relative">
                <button
                  type="button"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  className={`
                    flex h-9 items-center gap-1.5 rounded-full px-3.5
                    text-[13px] font-medium
                    transition-colors
                    ${
                      servicesOpen
                        ? "bg-fg/10 text-fg"
                        : "text-fg/65 hover:bg-fg/5 hover:text-fg"
                    }
                  `}
                >
                  Services
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      servicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* DESKTOP DROPDOWN */}
                {servicesOpen && (
                  <div
                    className="
                      absolute left-1/2 top-[calc(100%+10px)]
                      w-[760px]
                      -translate-x-1/2
                      rounded-2xl border border-fg/10
                      bg-surface/95
                      p-5
                      backdrop-blur-xl
                      shadow-[0_25px_70px_rgba(0,0,0,0.45)]
                    "
                  >
                    <div className="grid grid-cols-3 gap-x-6 gap-y-2">
                      {services.map((service) => (
                        <Link
                          key={service.href}
                          href={service.href}
                          onClick={() => setServicesOpen(false)}
                          className="
                            group flex gap-3 rounded-lg p-3
                            transition-colors
                            hover:bg-fg/[0.06]
                          "
                        >
                          <div
                            className="
                              mt-0.5 flex h-7 w-7 shrink-0
                              items-center justify-center
                              rounded-lg border border-primary/30
                              bg-primary/[0.08]
                              text-primary
                              transition-colors
                              group-hover:bg-primary
                              group-hover:text-primary-foreground
                            "
                          >
                            <ChevronRight className="h-3.5 w-3.5" />
                          </div>

                          <div className="min-w-0">
                            <p className="mb-1 text-xs font-semibold text-fg">
                              {service.title}
                            </p>

                            <p className="text-[11px] leading-relaxed text-fg/40 transition-colors group-hover:text-fg/60">
                              {service.description}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <NavLink href="/work">Our Work</NavLink>
              <NavLink href="/about">About</NavLink>
              <NavLink href="/blog">Blog</NavLink>
              <NavLink href="/contact">Contact</NavLink>
            </nav>

            {/* DESKTOP CTA */}
            <div className="hidden items-center gap-2 md:flex">
              <ThemeToggle />
              <a
                href={contact.bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  hidden h-9 items-center gap-1.5 rounded-full border border-fg/15
                  px-3.5 text-[13px] font-medium text-fg/80
                  transition-colors hover:bg-fg/5 hover:text-fg
                  lg:flex
                "
              >
                <CalendarDays className="h-3.5 w-3.5" />
                Book a Call
              </a>
              <Button asChild className="btn-ocean h-9 gap-2 rounded-full px-4 text-[13px] font-semibold">
                <Link href="/contact">
                  Get in Touch
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>

            {/* MOBILE: theme switch + menu button */}
            <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle className="h-10 w-10" />
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="
                flex h-10 w-10 items-center justify-center
                rounded-xl border border-fg/10
                bg-fg/[0.04]
                text-fg
                transition-colors
                hover:bg-fg/[0.08]
              "
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[90] bg-canvas/95 backdrop-blur-xl md:hidden">
          {/* top spacing for header */}
          <div className="h-[88px]" />

          {/* SCROLLABLE CONTENT */}
          <div data-lenis-prevent className="h-[calc(100dvh-88px)] overflow-y-auto overscroll-contain px-5 pb-8">
            <div className="mx-auto max-w-lg">
              {/* HOME */}
              <MobileLink href="/" onClick={closeMobileMenu} title="Home" />

              {/* SERVICES */}
              <div className="border-b border-fg/10">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="
                    flex w-full items-center justify-between
                    py-5
                    text-left
                    text-sm font-semibold
                    text-fg
                  "
                >
                  <span>Services</span>

                  <ChevronDown
                    className={`h-4 w-4 text-fg/50 transition-transform ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {mobileServicesOpen && (
                  <div className="pb-4">
                    {services.map((service) => (
                      <Link
                        key={service.href}
                        href={service.href}
                        onClick={closeMobileMenu}
                        className="
                          group block
                          border-t border-fg/[0.06]
                          px-2 py-4
                        "
                      >
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                            <ChevronRight className="h-3.5 w-3.5" />
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-fg">
                              {service.title}
                            </p>

                            <p className="mt-1 text-xs leading-relaxed text-fg/40">
                              {service.description}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <MobileLink href="/work" onClick={closeMobileMenu} title="Our Work" />

              <MobileLink
                href="/about"
                onClick={closeMobileMenu}
                title="About Us"
              />

              <MobileLink href="/blog" onClick={closeMobileMenu} title="Blog" />

              <MobileLink
                href="/contact"
                onClick={closeMobileMenu}
                title="Contact"
              />

              <div className="pt-6">
                <Button
                  asChild
                  size="lg"
                  className="btn-ocean w-full justify-center gap-2 rounded-full"
                >
                  <Link href="/contact" onClick={closeMobileMenu}>
                    Get in Touch
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="mt-3 w-full justify-center gap-2 rounded-full border-fg/15 bg-fg/5 text-fg hover:bg-fg/10 hover:text-fg"
                >
                  <a
                    href={contact.bookingHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMobileMenu}
                  >
                    <CalendarDays className="h-4 w-4" />
                    Book a 15-min Call
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="
        flex h-9 items-center rounded-full px-3.5
        text-[13px] font-medium
        text-fg/65
        transition-colors
        hover:bg-fg/5
        hover:text-fg
      "
    >
      {children}
    </Link>
  );
}

function MobileLink({
  href,
  title,
  onClick,
}: {
  href: string;
  title: string;
  onClick: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="
        flex items-center justify-between
        border-b border-fg/10
        py-5
        text-sm font-semibold
        text-fg
      "
    >
      {title}

      <ArrowRight className="h-4 w-4 text-fg/40" />
    </Link>
  );
}
