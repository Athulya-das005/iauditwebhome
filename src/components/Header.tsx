"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { motion, AnimatePresence } from "framer-motion";
import { industries } from "@/data/industries";

const industryNavItems = industries.map((industry) => ({
    label: industry.title,
    href: `/industries/${industry.slug}`,
}));

const standardsNavItems = [
    { label: "ISO 9001 Software", href: "/standards/iso-9001-audit-management-software" },
    { label: "ISO 14001 Software", href: "/standards/iso-14001-audit-management-software" },
    { label: "ISO 45001 Software", href: "/standards/iso-45001-audit-management-software" },
];

const industriesAndStandardsMegamenu = [
    {
        title: "By Industry",
        items: industryNavItems.slice(0, 6),
    },
    {
        title: "",
        items: industryNavItems.slice(6, 12),
    },
    {
        title: "",
        items: industryNavItems.slice(12, 16),
    },
    {
        title: "ISO Standards",
        items: standardsNavItems,
    },
];

export default function Header() {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isScrollingDown, setIsScrollingDown] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 1024);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        // Open Design–style condense with hysteresis (avoids jitter near threshold)
        const CONDENSE_ON = 64;
        const CONDENSE_OFF = 24;
        const DIRECTION_DELTA = 6;
        const HIDE_AFTER = 120;
        let condensed = false;
        let ticking = false;
        let lastY = window.scrollY;
        let goingDown = false;

        const apply = () => {
            ticking = false;
            const y = window.scrollY;
            if (!goingDown && y > HIDE_AFTER && y - lastY > DIRECTION_DELTA) {
                goingDown = true;
                setIsScrollingDown(true);
            } else if (goingDown && (lastY - y > DIRECTION_DELTA || y <= HIDE_AFTER)) {
                goingDown = false;
                setIsScrollingDown(false);
            }
            if (Math.abs(y - lastY) > DIRECTION_DELTA || y <= HIDE_AFTER) lastY = y;
            if (!condensed && y > CONDENSE_ON) {
                condensed = true;
                setIsScrolled(true);
            } else if (condensed && y < CONDENSE_OFF) {
                condensed = false;
                setIsScrolled(false);
            }
        };

        const onScroll = () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(apply);
        };

        condensed = window.scrollY > CONDENSE_ON;
        setIsScrolled(condensed);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);


    const buttonRef = useRef<HTMLAnchorElement>(null);
    const arrowRef = useRef<HTMLSpanElement>(null);

    const [hoveredItem, setHoveredItem] = useState<string | null>(null);
    const [expandedItem, setExpandedItem] = useState<string | null>(null);
    const [portalReady, setPortalReady] = useState(false);
    const closeMenuTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        setPortalReady(true);
    }, []);

    const openMegamenu = (label: string | null) => {
        if (closeMenuTimeoutRef.current) {
            clearTimeout(closeMenuTimeoutRef.current);
            closeMenuTimeoutRef.current = null;
        }
        setHoveredItem(label);
    };

    const scheduleCloseMegamenu = () => {
        if (closeMenuTimeoutRef.current) clearTimeout(closeMenuTimeoutRef.current);
        closeMenuTimeoutRef.current = setTimeout(() => {
            setHoveredItem(null);
            closeMenuTimeoutRef.current = null;
        }, 180);
    };

    useEffect(() => {
        return () => {
            if (closeMenuTimeoutRef.current) clearTimeout(closeMenuTimeoutRef.current);
        };
    }, []);

    interface NavItem {
        label: string;
        href: string;
        megamenu?: {
            title: string;
            items: { label: string; href: string }[];
            card?: {
                title: string;
                description: string;
                href: string;
            };
        }[];
    }

    const navItems: NavItem[] = [
        {
            label: "Industries & Solutions",
            // href: "/industries", // offline until directory page is ready
            href: "#",
            megamenu: industriesAndStandardsMegamenu,
        },
        { label: "ISO 9001:2026", href: "/iso-9001-2026-transition" },
        { label: "ISO 14001:2026", href: "/iso-14001-2026" },
        { label: "Pricing", href: "/pricing" },
        {
            label: "Resources",
            href: "/case-studies",
            megamenu: [
                {
                    title: "Resources",
                    items: [
                        { label: "Case Studies", href: "/case-studies" },
                        { label: "Blog", href: "/blog" },
                        { label: "ISO Audit Software", href: "/top-iso-audit-management-software" },
                    ],
                },
            ],
        },
        {
            label: "Company",
            href: "/about",
            megamenu: [
                {
                    title: "Company",
                    items: [
                        { label: "About Us", href: "/about" },
                        { label: "Built by Auditors", href: "/audit-management-software-built-by-auditors" },
                        { label: "Trust & Security", href: "/trust-and-security" },
                        { label: "Contact", href: "/contact" },
                    ],
                },
                {
                    title: "Cybersecurity",
                    items: [
                        { label: "Cyphers", href: "https://cypherssecurity.com/" },
                    ],
                },
            ],
        },
    ];

    useEffect(() => {
        if (buttonRef.current && arrowRef.current) {
            const button = buttonRef.current;
            const arrow = arrowRef.current;

            const handleMouseEnter = () => {
                gsap.to(arrow, { x: 4, y: -4, duration: 0.3, ease: "power2.out" });
                gsap.to(button, { scale: 1.05, duration: 0.25, ease: "power2.out" });
            };
            const handleMouseLeave = () => {
                gsap.to(arrow, { x: 0, y: 0, duration: 0.3, ease: "power2.out" });
                gsap.to(button, { scale: 1, duration: 0.25, ease: "power2.out" });
            };

            button.addEventListener("mouseenter", handleMouseEnter);
            button.addEventListener("mouseleave", handleMouseLeave);

            return () => {
                button.removeEventListener("mouseenter", handleMouseEnter);
                button.removeEventListener("mouseleave", handleMouseLeave);
            };
        }
    }, []);

    // Prevent scroll when menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
    }, [isMenuOpen]);

    // Floating capsule after scroll only — keep full-width while the mobile menu is open
    const isCondensed = isScrolled && !isMenuOpen;
    // These landing pages place a darkened image directly behind the transparent header.
    // /blog and author pages use the same light contrast bar so dark menu labels stay readable.
    const hasDarkHero =
        pathname === "/iso-14001-2026-self-assessment-tool" ||
        pathname === "/iso-audit-assessments/gap-analysis" ||
        pathname === "/iso-audit-assessments/iso-9001-gap-analysis" ||
        pathname === "/iso-audit-assessments/iso-9001-self-assessment" ||
        pathname === "/blog" ||
        pathname === "/author/mathew-chiweda";
    // Hide-on-scroll on the /blog listing and author page (not individual blog posts)
    const hideNavOnScroll = pathname === "/blog" || pathname === "/author/mathew-chiweda";
    // Individual blog posts use a Flowergrid-style reading chrome (Back to Blog only).
    const isBlogPost = Boolean(pathname?.startsWith("/blog/") && pathname !== "/blog");
    // Hide while scrolling down, reveal on scroll up
    const hideNavOnScrollDown = pathname === "/cybersecurity/cyphers";
    const isCyphers = pathname === "/cybersecurity/cyphers";

    const cyphersNavLinks = [
        { label: "Overview", href: "#overview" },
        { label: "Services", href: "#services" },
        { label: "Experience", href: "#experience" },
        { label: "About", href: "#about" },
        { label: "Recognition", href: "#recognition" },
    ];

    const handleCyphersScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        setIsMenuOpen(false);
        const targetId = href.replace("#", "");
        if (targetId === "overview") {
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            const offset = 90;
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = targetElement.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;
            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth",
            });
        }
    };

    const isHeaderVisible =
        !isBlogPost &&
        (isMenuOpen ||
            Boolean(hoveredItem) ||
            ((!hideNavOnScroll || !isScrolled) && (!hideNavOnScrollDown || !isScrollingDown)));

    if (isBlogPost) {
        return null;
    }

    return (
        <header
            className={`site-header-chrome${isHeaderVisible ? "" : " is-away"}`}
            style={{ fontFamily: '"Pp Neue Montreal", sans-serif' }}
            aria-hidden={!isHeaderVisible}
        >
            <div
                className={`site-header-nav${isCondensed ? " is-condensed" : ""}${hasDarkHero ? " has-dark-hero" : ""}`}
                onMouseEnter={() => {
                    if (closeMenuTimeoutRef.current) {
                        clearTimeout(closeMenuTimeoutRef.current);
                        closeMenuTimeoutRef.current = null;
                    }
                }}
                onMouseLeave={scheduleCloseMegamenu}
                style={{ position: "relative" }}
            >
            <div className="site-header-nav-inner">
                {/* Left: Logo */}
                <div className="site-header-brand" style={{ display: "flex", alignItems: "center", minWidth: 0, zIndex: 10 }}>
                    {isCyphers ? (
                        <a
                            href="#overview"
                            onClick={(e) => handleCyphersScroll(e, "#overview")}
                            style={{ display: "flex", alignItems: "center", flexShrink: 0, textDecoration: "none" }}
                        >
                            <Image
                                src="/cyphers-logo.png"
                                alt="Cyphers"
                                width={1400}
                                height={1425}
                                style={{
                                    height: isMobile ? "56px" : isCondensed ? "56px" : "68px",
                                    width: "auto",
                                    objectFit: "contain",
                                    display: "block",
                                    transition: "height 420ms cubic-bezier(0.22, 0.61, 0.36, 1)",
                                }}
                                priority
                            />
                        </a>
                    ) : (
                        <Link href="/" style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
                            <Image
                                src="/iaudit-logo-nav.png"
                                alt="iAudit Global company logo"
                                width={271}
                                height={200}
                                style={{
                                    height: isMobile ? "44px" : isCondensed ? "48px" : "52px",
                                    width: "auto",
                                    objectFit: "contain",
                                    display: "block",
                                    transition: "height 420ms cubic-bezier(0.22, 0.61, 0.36, 1)",
                                }}
                                priority
                            />
                        </Link>
                    )}
                </div>

                {/* Center: Desktop Navigation */}
                {isCyphers ? (
                    <nav
                        className="hidden-mobile site-header-links"
                        style={{
                            display: "flex",
                            gap: "2.2rem",
                            alignItems: "center",
                            zIndex: 10,
                        }}
                    >
                        {cyphersNavLinks.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                onClick={(e) => handleCyphersScroll(e, item.href)}
                                style={{
                                    fontWeight: 500,
                                    fontSize: "0.9375rem",
                                    color: "#1f2937",
                                    letterSpacing: "-0.01em",
                                    whiteSpace: "nowrap",
                                    transition: "color 0.2s ease",
                                    fontFamily: '"Pp Neue Montreal", sans-serif',
                                    textDecoration: "none",
                                    padding: "0.5rem 0.25rem",
                                    cursor: "pointer",
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.color = "#058c42")}
                                onMouseLeave={(e) => (e.currentTarget.style.color = "#1f2937")}
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>
                ) : (
                    <nav
                        className="hidden-mobile site-header-links"
                        style={{
                            display: "flex",
                            gap: "clamp(0.65rem, 1.1vw, 1.25rem)",
                            alignItems: "center",
                            zIndex: 10,
                        }}
                    >
                        {navItems.map((item) => {
                            const isIso2026 = item.label === "ISO 14001:2026" || item.label === "ISO 9001:2026";
                            return (
                            <div
                                key={item.label}
                                onMouseEnter={() => openMegamenu(item.megamenu ? item.label : null)}
                                style={{ position: "relative", padding: "1rem 0", flexShrink: 0 }}
                            >
                                <Link
                                    href={item.href}
                                    style={{
                                        fontWeight: 500,
                                        fontSize: isIso2026 ? "0.875rem" : "0.9375rem",
                                        color: hoveredItem === item.label ? "#058c42" : (isIso2026 ? "#03624c" : "#1f2937"),
                                        letterSpacing: "-0.01em",
                                        whiteSpace: "nowrap",
                                        transition: "color 0.2s ease",
                                        fontFamily: '"Pp Neue Montreal", sans-serif',
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "5px",
                                    }}
                                >
                                    {item.label}
                                    {item.megamenu && (
                                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{
                                            transition: "transform 0.3s",
                                            transform: hoveredItem === item.label ? "rotate(180deg)" : "rotate(0deg)"
                                        }}>
                                            <polyline points="6 9 12 15 18 9"></polyline>
                                        </svg>
                                    )}
                                </Link>
                            </div>
                            );
                        })}
                    </nav>
                )}

                {/* Right Actions (Desktop) */}
                {isCyphers ? (
                    <div
                        className="hidden-mobile site-header-actions"
                        style={{
                            display: "flex",
                            alignItems: "center",
                            zIndex: 10,
                        }}
                    >
                        <a
                            href="#contact"
                            onClick={(e) => handleCyphersScroll(e, "#contact")}
                            className="btn-animate btn-animate-pill"
                            style={{
                                padding: "0.58rem 1.65rem",
                                borderRadius: "9999px",
                                fontWeight: 500,
                                fontSize: "0.88rem",
                                fontFamily: '"Pp Neue Montreal", sans-serif',
                                letterSpacing: "0.01em",
                                backgroundColor: "#058c42",
                                color: "#ffffff",
                                textDecoration: "none",
                                border: "none",
                                boxShadow: "none",
                                isolation: "isolate",
                                transform: "translateZ(0)",
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                            }}
                        >
                            <span>Contact</span>
                        </a>
                    </div>
                ) : (
                    <div
                        className="hidden-mobile site-header-actions"
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.75rem",
                            zIndex: 10,
                            flexShrink: 0,
                            whiteSpace: "nowrap",
                        }}
                    >
                        <Link
                            href="https://apps.iaudit.global/login"
                            className="btn-animate btn-animate-pill"
                            style={{
                                padding: "0.55rem 1.2rem",
                                borderRadius: "9999px",
                                fontWeight: 500,
                                fontSize: "0.88rem",
                                fontFamily: '"Pp Neue Montreal", sans-serif',
                                letterSpacing: "0.01em",
                                backgroundColor: "#058c42",
                                border: "none",
                                boxShadow: "none",
                                isolation: "isolate",
                                transform: "translateZ(0)",
                                whiteSpace: "nowrap",
                                flexShrink: 0,
                            }}
                        >
                            <span style={{ whiteSpace: "nowrap" }}>Login</span>
                        </Link>
                        <Link
                            href="https://apps.iaudit.global"
                            ref={buttonRef}
                            className="btn-animate btn-animate-pill"
                            style={{
                                gap: "0.4rem",
                                padding: "0.55rem 1.35rem",
                                borderRadius: "9999px",
                                fontWeight: 500,
                                fontSize: "0.88rem",
                                fontFamily: '"Pp Neue Montreal", sans-serif',
                                letterSpacing: "0.01em",
                                willChange: "transform",
                                backgroundColor: "#058c42",
                                border: "none",
                                boxShadow: "none",
                                isolation: "isolate",
                                transform: "translateZ(0)",
                                whiteSpace: "nowrap",
                                flexShrink: 0,
                            }}
                        >
                            <span style={{ whiteSpace: "nowrap", display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                                Get started free
                                <span ref={arrowRef} style={{ display: "inline-flex", alignItems: "center", flexShrink: 0 }}>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="7" y1="17" x2="17" y2="7" />
                                        <polyline points="7 7 17 7 17 17" />
                                    </svg>
                                </span>
                            </span>
                        </Link>
                    </div>
                )}

                {/* Mobile Menu Toggle */}
                <button
                    className="only-mobile"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: "0.5rem",
                        zIndex: 1100,
                        position: "relative",
                        visibility: isMenuOpen ? "hidden" : "visible",
                        flexShrink: 0,
                        marginLeft: "auto",
                    }}
                >
                    <div style={{
                        width: "24px",
                        height: "18px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between"
                    }}>
                        <motion.span
                            animate={{ rotate: isMenuOpen ? 45 : 0, y: isMenuOpen ? 8 : 0 }}
                            style={{ width: "100%", height: "2px", backgroundColor: "#111827", borderRadius: "10px" }}
                        />
                        <motion.span
                            animate={{ opacity: isMenuOpen ? 0 : 1 }}
                            style={{ width: "100%", height: "2px", backgroundColor: "#111827", borderRadius: "10px" }}
                        />
                        <motion.span
                            animate={{ rotate: isMenuOpen ? -45 : 0, y: isMenuOpen ? -8 : 0 }}
                            style={{ width: "100%", height: "2px", backgroundColor: "#111827", borderRadius: "10px" }}
                        />
                    </div>
                </button>
            </div>

            {/* Desktop Megamenu Popup */}
            <AnimatePresence>
                {!isCyphers && hoveredItem && navItems.find(n => n.label === hoveredItem)?.megamenu && (() => {
                    const activeMegamenu = navItems.find(n => n.label === hoveredItem)?.megamenu ?? [];
                    const isIndustriesMenu = hoveredItem === "Industries & Solutions";
                    const isCompanyMenu = hoveredItem === "Company";
                    const columnCount = Math.min(activeMegamenu.length, 4);
                    return (
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        onMouseEnter={() => openMegamenu(hoveredItem)}
                        style={{
                            position: "absolute",
                            top: "100%",
                            left: 0,
                            right: 0,
                            /* Keep a continuous hover bridge so the cursor can reach the panel */
                            paddingTop: "0.75rem",
                            backgroundColor: "transparent",
                            zIndex: 5,
                        }}
                    >
                    <div
                        style={{
                            backgroundColor: isIndustriesMenu
                                ? "rgba(244, 244, 245, 0.98)"
                                : "rgba(255, 255, 255, 0.98)",
                            backdropFilter: "blur(16px)",
                            WebkitBackdropFilter: "blur(16px)",
                            border: "1px solid rgba(15, 23, 42, 0.08)",
                            borderRadius: "28px",
                            boxShadow: "0 24px 48px rgba(15, 23, 42, 0.14)",
                            padding: isIndustriesMenu ? "2rem 0 2.25rem" : "2.5rem 0",
                            overflow: "hidden",
                        }}
                    >
                        <div style={{
                            maxWidth: "1240px",
                            margin: "0 auto",
                            display: "grid",
                            gridTemplateColumns: isIndustriesMenu
                                ? "1.1fr 1.1fr 1.1fr 0.85fr"
                                : isCompanyMenu
                                    ? "max-content max-content"
                                    : `repeat(${columnCount}, 1fr)`,
                            justifyContent: isCompanyMenu ? "start" : undefined,
                            gap: isIndustriesMenu ? "1rem" : "4rem",
                            padding: "0 2rem",
                            alignItems: "stretch",
                        }}>
                            {activeMegamenu.map((section, sIdx) => (
                                <div
                                    key={sIdx}
                                    style={isIndustriesMenu ? {
                                        background: "#fff",
                                        borderRadius: "16px",
                                        border: "1px solid #ececec",
                                        padding: "1.75rem 1.85rem",
                                        boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                                        display: "flex",
                                        flexDirection: "column",
                                        minHeight: "100%",
                                    } : undefined}
                                >
                                    {section.title ? (
                                    <h4 style={{
                                        fontSize: isIndustriesMenu ? "0.95rem" : "0.8rem",
                                        fontWeight: isIndustriesMenu ? 600 : 700,
                                        color: isIndustriesMenu ? "#111827" : "#6b7280",
                                        textTransform: isIndustriesMenu ? "none" : "uppercase",
                                        letterSpacing: isIndustriesMenu ? "-0.01em" : "0.05em",
                                        marginBottom: "1.25rem",
                                        fontFamily: '"Pp Neue Montreal", sans-serif',
                                    }}>
                                        {section.title}
                                    </h4>
                                    ) : (
                                        <div style={{ height: isIndustriesMenu ? "1.95rem" : "1.25rem", marginBottom: "1.25rem" }} aria-hidden />
                                    )}
                                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: isIndustriesMenu ? "0.85rem" : "0.75rem", flex: 1 }}>
                                        {section.items.map((link, lIdx) => (
                                            <li key={lIdx}>
                                                <Link
                                                    href={link.href}
                                                    {...(link.href.startsWith("http")
                                                        ? { target: "_blank", rel: "noopener noreferrer" }
                                                        : {})}
                                                    style={{
                                                        fontSize: "0.92rem",
                                                        color: "#111827",
                                                        textDecoration: "none",
                                                        transition: "all 0.2s",
                                                        fontWeight: 400,
                                                        display: "block",
                                                        padding: "2px 0",
                                                        lineHeight: 1.4,
                                                    }}
                                                    onMouseEnter={(e) => (e.currentTarget.style.color = "#058c42")}
                                                    onMouseLeave={(e) => (e.currentTarget.style.color = "#111827")}
                                                >
                                                    {link.label}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                    {section.card && (
                                        <Link
                                            href={section.card.href}
                                            style={{
                                                marginTop: "1.5rem",
                                                padding: "1.1rem 1.15rem",
                                                borderRadius: "12px",
                                                background: "#f8faf9",
                                                border: "1px solid #e8f0ec",
                                                textDecoration: "none",
                                                display: "block",
                                                transition: "all 0.2s ease",
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.borderColor = "#bbf7d0";
                                                e.currentTarget.style.background = "#f0fdf4";
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.borderColor = "#e8f0ec";
                                                e.currentTarget.style.background = "#f8faf9";
                                            }}
                                        >
                                            <div style={{
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "space-between",
                                                gap: "0.75rem",
                                                marginBottom: "0.45rem",
                                            }}>
                                                <span style={{
                                                    fontSize: "0.92rem",
                                                    fontWeight: 600,
                                                    color: "#111827",
                                                    fontFamily: '"Pp Neue Montreal", sans-serif',
                                                }}>
                                                    {section.card.title}
                                                </span>
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#058c42" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                    <line x1="5" y1="12" x2="19" y2="12" />
                                                    <polyline points="12 5 19 12 12 19" />
                                                </svg>
                                            </div>
                                            <p style={{
                                                margin: 0,
                                                fontSize: "0.82rem",
                                                lineHeight: 1.55,
                                                color: "#6b7280",
                                                fontFamily: '"Pp Neue Montreal", sans-serif',
                                            }}>
                                                {section.card.description}
                                            </p>
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                    </motion.div>
                    );
                })()}
            </AnimatePresence>

            {/* Mobile Menu — portaled fullscreen so it is not clipped by the header capsule */}
            {portalReady
                ? createPortal(
                      <AnimatePresence>
                          {isMenuOpen && (
                              <motion.div
                                  key="mobile-nav"
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  exit={{ opacity: 0 }}
                                  transition={{ duration: 0.2 }}
                                  style={{
                                      position: "fixed",
                                      inset: 0,
                                      width: "100vw",
                                      height: "100dvh",
                                      maxHeight: "100dvh",
                                      backgroundColor: "#fff",
                                      zIndex: 4000,
                                      display: "flex",
                                      flexDirection: "column",
                                      pointerEvents: "auto",
                                      overflow: "hidden",
                                  }}
                                  role="dialog"
                                  aria-modal="true"
                                  aria-label="Main menu"
                              >
                                  {/* Top bar: logo + close (Flowergrid-style fit) */}
                                  <div
                                      style={{
                                          flexShrink: 0,
                                          display: "flex",
                                          alignItems: "center",
                                          justifyContent: "space-between",
                                          gap: "1rem",
                                          padding:
                                              "max(0.75rem, env(safe-area-inset-top)) max(1.15rem, env(safe-area-inset-right)) 0.75rem max(1.15rem, env(safe-area-inset-left))",
                                          minHeight: "64px",
                                          borderBottom: "1px solid #f1f5f9",
                                      }}
                                  >
                                      {isCyphers ? (
                                          <a
                                              href="#overview"
                                              onClick={(e) => {
                                                  handleCyphersScroll(e, "#overview");
                                                  setIsMenuOpen(false);
                                              }}
                                              style={{ display: "flex", alignItems: "center", flexShrink: 0 }}
                                          >
                                              <Image
                                                  src="/cyphers-logo.png"
                                                  alt="Cyphers"
                                                  width={1400}
                                                  height={1425}
                                                  style={{ height: "52px", width: "auto", objectFit: "contain", display: "block" }}
                                              />
                                          </a>
                                      ) : (
                                          <Link
                                              href="/"
                                              onClick={() => setIsMenuOpen(false)}
                                              style={{ display: "flex", alignItems: "center", flexShrink: 0 }}
                                          >
                                              <Image
                                                  src="/iaudit-logo-nav.png"
                                                  alt="iAudit Global"
                                                  width={180}
                                                  height={133}
                                                  style={{ height: "40px", width: "auto", objectFit: "contain", display: "block" }}
                                              />
                                          </Link>
                                      )}
                                      <button
                                          type="button"
                                          onClick={() => setIsMenuOpen(false)}
                                          style={{
                                              background: "#f3f4f6",
                                              border: "none",
                                              cursor: "pointer",
                                              padding: 0,
                                              display: "flex",
                                              alignItems: "center",
                                              justifyContent: "center",
                                              width: "44px",
                                              height: "44px",
                                              borderRadius: "999px",
                                              flexShrink: 0,
                                          }}
                                          aria-label="Close menu"
                                      >
                                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                                              <line x1="5" y1="5" x2="19" y2="19" />
                                              <line x1="19" y1="5" x2="5" y2="19" />
                                          </svg>
                                      </button>
                                  </div>

                                  {/* Nav links — fill remaining space */}
                                  <div
                                      style={{
                                          flex: 1,
                                          minHeight: 0,
                                          overflowY: "auto",
                                          WebkitOverflowScrolling: "touch",
                                          padding: "0.5rem 1.25rem 1rem",
                                          display: "flex",
                                          flexDirection: "column",
                                          justifyContent: "flex-start",
                                      }}
                                  >
                                      {isCyphers ? (
                                          cyphersNavLinks.map((item, index) => (
                                              <motion.div
                                                  key={item.label}
                                                  initial={{ opacity: 0, y: 10 }}
                                                  animate={{ opacity: 1, y: 0 }}
                                                  transition={{ delay: 0.04 + index * 0.04 }}
                                                  style={{ borderBottom: "1px solid #f1f5f9" }}
                                              >
                                                  <a
                                                      href={item.href}
                                                      onClick={(e) => {
                                                          handleCyphersScroll(e, item.href);
                                                          setIsMenuOpen(false);
                                                      }}
                                                      style={{
                                                          fontSize: "1.15rem",
                                                          fontWeight: 600,
                                                          color: "#111827",
                                                          display: "flex",
                                                          alignItems: "center",
                                                          justifyContent: "space-between",
                                                          padding: "1.05rem 0",
                                                          cursor: "pointer",
                                                          minHeight: "52px",
                                                          textDecoration: "none",
                                                      }}
                                                  >
                                                      <span>{item.label}</span>
                                                  </a>
                                              </motion.div>
                                          ))
                                      ) : (
                                          navItems.map((item, index) => (
                                          <motion.div
                                              key={item.label}
                                              initial={{ opacity: 0, y: 10 }}
                                              animate={{ opacity: 1, y: 0 }}
                                              transition={{ delay: 0.04 + index * 0.04 }}
                                              style={{ borderBottom: "1px solid #f1f5f9" }}
                                          >
                                              <div
                                                  onClick={() => {
                                                      if (item.megamenu) {
                                                          setExpandedItem(expandedItem === item.label ? null : item.label);
                                                      } else {
                                                          setIsMenuOpen(false);
                                                      }
                                                  }}
                                                  style={{
                                                      fontSize: "1.15rem",
                                                      fontWeight: 600,
                                                      color: "#111827",
                                                      display: "flex",
                                                      alignItems: "center",
                                                      justifyContent: "space-between",
                                                      padding: "1.05rem 0",
                                                      cursor: "pointer",
                                                      minHeight: "52px",
                                                  }}
                                              >
                                                  {item.megamenu ? (
                                                      <>
                                                          <span>{item.label}</span>
                                                          <svg
                                                              width="18"
                                                              height="18"
                                                              viewBox="0 0 24 24"
                                                              fill="none"
                                                              stroke="currentColor"
                                                              strokeWidth="2.5"
                                                              strokeLinecap="round"
                                                              strokeLinejoin="round"
                                                              style={{
                                                                  transition: "transform 0.25s ease",
                                                                  transform: expandedItem === item.label ? "rotate(180deg)" : "rotate(0deg)",
                                                                  color: "#9ca3af",
                                                                  flexShrink: 0,
                                                              }}
                                                          >
                                                              <polyline points="6 9 12 15 18 9" />
                                                          </svg>
                                                      </>
                                                  ) : (
                                                      <Link
                                                          href={item.href}
                                                          onClick={() => setIsMenuOpen(false)}
                                                          style={{ color: "inherit", textDecoration: "none", width: "100%" }}
                                                      >
                                                          {item.label}
                                                      </Link>
                                                  )}
                                              </div>

                                              <AnimatePresence>
                                                  {item.megamenu && expandedItem === item.label && (
                                                      <motion.div
                                                          initial={{ height: 0, opacity: 0 }}
                                                          animate={{ height: "auto", opacity: 1 }}
                                                          exit={{ height: 0, opacity: 0 }}
                                                          style={{ overflow: "hidden" }}
                                                      >
                                                          <div style={{ padding: "0 0 1.15rem 0.15rem", display: "flex", flexDirection: "column", gap: "1.1rem" }}>
                                                              {item.megamenu.map((section, sIdx) => (
                                                                  <div key={sIdx}>
                                                                      {section.title ? (
                                                                          <span
                                                                              style={{
                                                                                  fontSize: "0.72rem",
                                                                                  fontWeight: 700,
                                                                                  color: "#9ca3af",
                                                                                  textTransform: "uppercase",
                                                                                  letterSpacing: "0.06em",
                                                                              }}
                                                                          >
                                                                              {section.title}
                                                                          </span>
                                                                      ) : null}
                                                                      <div
                                                                          style={{
                                                                              display: "flex",
                                                                              flexDirection: "column",
                                                                              gap: "0.75rem",
                                                                              marginTop: section.title ? "0.65rem" : 0,
                                                                              paddingLeft: "0.85rem",
                                                                          }}
                                                                      >
                                                                          {section.items.map((link, lIdx) => (
                                                                              <Link
                                                                                  key={lIdx}
                                                                                  href={link.href}
                                                                                  {...(link.href.startsWith("http")
                                                                                      ? { target: "_blank", rel: "noopener noreferrer" }
                                                                                      : {})}
                                                                                  onClick={() => setIsMenuOpen(false)}
                                                                                  style={{
                                                                                      fontSize: "1rem",
                                                                                      color: "#4b5563",
                                                                                      fontWeight: 500,
                                                                                      textDecoration: "none",
                                                                                      lineHeight: 1.35,
                                                                                  }}
                                                                              >
                                                                                  {link.label}
                                                                              </Link>
                                                                          ))}
                                                                          {section.card && (
                                                                              <Link
                                                                                  href={section.card.href}
                                                                                  onClick={() => setIsMenuOpen(false)}
                                                                                  style={{
                                                                                      marginTop: "0.25rem",
                                                                                      padding: "0.9rem 1rem",
                                                                                      borderRadius: "12px",
                                                                                      background: "#f8faf9",
                                                                                      border: "1px solid #e8f0ec",
                                                                                      textDecoration: "none",
                                                                                  }}
                                                                              >
                                                                                  <div style={{ fontSize: "0.95rem", fontWeight: 600, color: "#111827", marginBottom: "0.3rem" }}>
                                                                                      {section.card.title}
                                                                                  </div>
                                                                                  <div style={{ fontSize: "0.85rem", color: "#6b7280", lineHeight: 1.5 }}>
                                                                                      {section.card.description}
                                                                                  </div>
                                                                              </Link>
                                                                          )}
                                                                      </div>
                                                                  </div>
                                                              ))}
                                                          </div>
                                                      </motion.div>
                                                  )}
                                              </AnimatePresence>
                                          </motion.div>
                                      ))
                                      )}
                                  </div>

                                  {/* Bottom CTAs — pinned to viewport bottom */}
                                  <div
                                      style={{
                                          flexShrink: 0,
                                          padding:
                                              "1rem 1.25rem max(1.25rem, env(safe-area-inset-bottom))",
                                          backgroundColor: "#f9fafb",
                                          borderTop: "1px solid #f1f5f9",
                                      }}
                                  >
                                      {isCyphers ? (
                                          <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                                              <a
                                                  href="#contact"
                                                  onClick={(e) => {
                                                      handleCyphersScroll(e, "#contact");
                                                      setIsMenuOpen(false);
                                                  }}
                                                  className="btn-animate"
                                                  style={{
                                                      width: "100%",
                                                      padding: "0.9rem 1rem",
                                                      borderRadius: "10px",
                                                      fontSize: "1rem",
                                                      fontWeight: 600,
                                                      textAlign: "center",
                                                      justifyContent: "center",
                                                      display: "flex",
                                                      boxSizing: "border-box",
                                                      textDecoration: "none",
                                                      backgroundColor: "#16a34a",
                                                      color: "#ffffff",
                                                  }}
                                              >
                                                  <span>Contact</span>
                                              </a>
                                          </div>
                                      ) : (
                                          <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                                              <Link
                                                  href="https://apps.iaudit.global/login"
                                                  onClick={() => setIsMenuOpen(false)}
                                                  style={{
                                                      width: "100%",
                                                      padding: "0.9rem 1rem",
                                                      borderRadius: "10px",
                                                      fontSize: "1rem",
                                                      fontWeight: 600,
                                                      textAlign: "center",
                                                      textDecoration: "none",
                                                      color: "#111827",
                                                      backgroundColor: "#fff",
                                                      border: "1px solid #e5e7eb",
                                                      boxSizing: "border-box",
                                                  }}
                                              >
                                                  Log in
                                              </Link>
                                              <Link
                                                  href="https://apps.iaudit.global"
                                                  onClick={() => setIsMenuOpen(false)}
                                                  className="btn-animate"
                                                  style={{
                                                      width: "100%",
                                                      padding: "0.9rem 1rem",
                                                      borderRadius: "10px",
                                                      fontSize: "1rem",
                                                      fontWeight: 600,
                                                      textAlign: "center",
                                                      justifyContent: "center",
                                                      display: "flex",
                                                      boxSizing: "border-box",
                                                      textDecoration: "none",
                                                  }}
                                              >
                                                  <span>Sign up for free</span>
                                              </Link>
                                          </div>
                                      )}
                                  </div>
                              </motion.div>
                          )}
                      </AnimatePresence>,
                      document.body
                  )
                : null}
            </div>
        </header>
    );
}
