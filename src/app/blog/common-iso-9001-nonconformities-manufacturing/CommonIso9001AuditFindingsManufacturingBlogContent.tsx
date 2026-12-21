"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import FAQAccordion from "@/components/FAQAccordion";

const HERO_IMAGE = "/images/blog/common-iso-9001-nonconformities-manufacturing.jpg";
const MANUFACTURING_URL = "/industries/manufacturing-iso-audit-software";

const tocItems = [
    { id: "intro", label: "Introduction" },
    { id: "findings", label: "Common Audit Findings" },
    { id: "checklist", label: "Free Manufacturing Checklist" },
    { id: "nonconformity", label: "When It Becomes a Nonconformity" },
    { id: "writing", label: "Writing the Finding" },
    { id: "repeat", label: "Stopping Repeat Findings" },
    { id: "iaudit", label: "Track Findings in iAudit Global" },
    { id: "faq", label: "Frequently Asked Questions" },
];

const findingRows = [
    {
        area: "Outdated work instructions · Clause 7.5.3",
        look: "An operator uses revision C after revision D became applicable to the job.",
        check: "Compare the instruction at the workstation with the approved revision history and the requirements for that production order.",
    },
    {
        area: "Missed production checks · Clause 8.5.1",
        look: "Production restarts after a changeover before the required first-off inspection.",
        check: "Compare the setup instruction, production restart time and inspection record.",
    },
    {
        area: "Overdue calibration or verification · Clause 7.1.5",
        look: "A gauge is used to accept a batch after its required calibration interval has expired.",
        check: "Match the gauge ID and date on the inspection record to the calibration or verification history.",
    },
    {
        area: "Gaps in batch traceability · Clause 8.5.2",
        look: "Parts are repacked after rework and lose the required link to their original lot.",
        check: "Trace the dispatch label back through the rework, production and material records. Check whether any authorised record preserves the link.",
    },
    {
        area: "Supplier approval gaps · Clause 8.4",
        look: "The factory sends components for heat treatment to a site it approved for a different process.",
        check: "Compare the purchase order and treatment certificate with the approval scope and the factory’s supplier evaluation criteria.",
    },
    {
        area: "Competence gaps · Clause 7.2",
        look: "An operator carries out a final inspection that requires task authorisation. The sampled records show the authorisation was still pending.",
        check: "Check the competence criteria, assessment and authorisation for the person who performed that inspection.",
    },
    {
        area: "Early product release · Clause 8.6",
        look: "A batch ships before a required test is complete.",
        check: "Compare the test, release and dispatch times. Check whether any applicable exception was authorised.",
    },
    {
        area: "Inadequate control of rejected material · Clause 8.7",
        look: "Reworked parts return to available stock before the required reinspection.",
        check: "Follow the rejection record through the hold, rework and stock movements. Check the evidence used to return the parts to stock.",
    },
    {
        area: "Corrective action closed before verification · Clause 10.2",
        look: "The team closes an action after a briefing, then the same inspection step is missed on another shift.",
        check: "Check what changed in the process and what evidence the team reviewed to judge whether the action was effective.",
    },
];

const faqItems = [
    {
        question: "1. What are common ISO 9001 audit findings in manufacturing?",
        answer: (
            <span>
                Examples include an operator using an obsolete drawing, a line restarting before a required first-off
                inspection, or a gauge being used after its calibration due date. I also check for gaps in supplier
                approval, batch traceability, operator competence, product release and corrective action follow-up.
            </span>
        ),
    },
    {
        question: "2. When should you raise a nonconformity in a manufacturing audit?",
        answer: (
            <span>
                I raise a nonconformity when objective evidence shows that a specific requirement was missed. The
                requirement may come from ISO 9001, a customer specification or an internal procedure. I record what
                applied, what I examined and where the gap occurred.{" "}
                <Link
                    href="/blog/audit-findings-vs-nonconformities"
                    style={{ color: "#006644", fontWeight: 600, textDecoration: "underline" }}
                >
                    How to distinguish a nonconformity from other audit findings
                </Link>
                .
            </span>
        ),
    },
    {
        question: "3. What should you check if a gauge is past its calibration due date?",
        answer: (
            <span>
                I match the gauge ID and calibration history to the inspection records to establish when it was used. If
                the gauge was used for final acceptance outside its required calibration interval, I record the evidence
                and ask the process owner to assess which measurements and batches may be affected.
            </span>
        ),
    },
    {
        question: "4. How do you verify batch traceability during an ISO 9001 audit?",
        answer: (
            <span>
                Where batch traceability is required, I select a shipped lot and trace it back through the release,
                production and material records. If parts were split, reworked or repacked, I check whether the records
                still connect them to the original lot.
            </span>
        ),
    },
    {
        question: "5. What is the difference between ISO 9001 clauses 8.6 and 8.7?",
        answer: (
            <span>
                Clause 8.6 covers product release, including evidence that acceptance criteria were met and who authorised
                release. Clause 8.7 covers how the factory identifies and controls nonconforming outputs to prevent
                unintended use or shipment. A batch shipped before a required test and a rejected batch returned to stock
                illustrate the two issues.
            </span>
        ),
    },
    {
        question: "6. How can manufacturers prevent repeat ISO 9001 audit findings?",
        answer: (
            <span>
                I work with the process owner to understand what allowed the failure, then agree what evidence will show
                the change worked. If an overdue gauge was used for inspection, I’d check how the next gauge due for
                calibration is handled and review subsequent inspection records.{" "}
                <Link
                    href="/blog/corrective-actions-after-an-internal-audit-findings-to-closure"
                    style={{ color: "#006644", fontWeight: 600, textDecoration: "underline" }}
                >
                    How to verify corrective action before closure
                </Link>
                .
            </span>
        ),
    },
    {
        question: "7. Where can I get a free ISO 9001 manufacturing audit checklist?",
        answer: (
            <span>
                iAudit Global offers a free ISO 9001 manufacturing audit checklist covering areas such as traceability,
                calibration and corrective actions. Use it to prepare questions and choose which jobs, shifts and records
                to sample.{" "}
                <Link href={MANUFACTURING_URL} style={{ color: "#006644", fontWeight: 600, textDecoration: "underline" }}>
                    Get the free manufacturing audit checklists
                </Link>
                .
            </span>
        ),
    },
];

const linkStyle: React.CSSProperties = { color: "#006644", fontWeight: 600, textDecoration: "underline" };

export default function CommonIso9001AuditFindingsManufacturingBlogContent() {
    const [isMobile, setIsMobile] = useState(false);
    const [activeSection, setActiveSection] = useState("intro");
    const [tocOpen, setTocOpen] = useState(false);

    const font = '"Pp Neue Montreal", sans-serif';

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 900);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    useEffect(() => {
        const onScroll = () => {
            for (let i = tocItems.length - 1; i >= 0; i--) {
                const el = document.getElementById(tocItems[i].id);
                if (el && el.getBoundingClientRect().top < 140) {
                    setActiveSection(tocItems[i].id);
                    return;
                }
            }
            setActiveSection(tocItems[0].id);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const scrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
        if (isMobile) setTocOpen(false);
    };

    return (
        <div style={{ backgroundColor: "#f9f7f4", minHeight: "100vh", fontFamily: font }}>
            <div className="blog-reading-scope">
                <div
                    style={{
                        position: "relative",
                        width: "100%",
                        height: isMobile ? "55vw" : "60vh",
                        minHeight: isMobile ? "240px" : "420px",
                        maxHeight: "640px",
                        overflow: "hidden",
                    }}
                >
                    <Image
                        src={HERO_IMAGE}
                        alt="Common ISO 9001 Audit Findings in Manufacturing"
                        fill
                        priority
                        sizes="100vw"
                        style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                    <div
                        style={{
                            position: "absolute",
                            inset: 0,
                            background: "linear-gradient(to bottom, rgba(0,0,0,0.2) 20%, rgba(0,0,0,0.7) 100%)",
                        }}
                    />
                    <div
                        style={{
                            position: "absolute",
                            bottom: isMobile ? "1.25rem" : "2.25rem",
                            left: isMobile ? "1.25rem" : "2.5rem",
                            right: isMobile ? "1.25rem" : "2.5rem",
                        }}
                    >
                        <span
                            style={{
                                display: "inline-block",
                                background: "rgba(255,255,255,0.18)",
                                backdropFilter: "blur(8px)",
                                border: "1px solid rgba(255,255,255,0.35)",
                                color: "#fff",
                                borderRadius: "999px",
                                padding: "4px 14px",
                                fontSize: "0.75rem",
                                fontWeight: 600,
                                letterSpacing: "0.08em",
                                textTransform: "uppercase",
                                marginBottom: "0.75rem",
                                fontFamily: font,
                            }}
                        >
                            ISO 9001
                        </span>
                        <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
                            <span style={{ color: "rgba(255,255,255,0.9)", fontSize: "0.84rem", fontFamily: font }}>
                                December 21, 2026
                            </span>
                            <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.75rem" }}>●</span>
                            <span style={{ color: "rgba(255,255,255,0.9)", fontSize: "0.84rem", fontFamily: font }}>
                                10 Min Read
                            </span>
                        </div>
                    </div>
                </div>

                <div
                    style={{
                        borderBottom: "1px solid #e8e4df",
                        backgroundColor: "#f9f7f4",
                        position: "sticky",
                        top: "var(--blog-sticky-top)",
                        zIndex: 50,
                    }}
                >
                    <div
                        style={{
                            maxWidth: "1260px",
                            margin: "0 auto",
                            padding: "0 1.5rem",
                            height: "50px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                        }}
                    >
                        <Link
                            href="/blog"
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "6px",
                                color: "#6B7280",
                                fontSize: "0.79rem",
                                fontWeight: 500,
                                textDecoration: "none",
                                letterSpacing: "0.04em",
                                textTransform: "uppercase",
                                fontFamily: font,
                            }}
                        >
                            Back To Blog
                        </Link>
                        {isMobile && (
                            <button
                                onClick={() => setTocOpen((v) => !v)}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "5px",
                                    background: "none",
                                    border: "1px solid #e8e4df",
                                    borderRadius: "6px",
                                    padding: "4px 10px",
                                    cursor: "pointer",
                                    color: "#374151",
                                    fontSize: "0.79rem",
                                    fontFamily: font,
                                }}
                            >
                                Contents
                            </button>
                        )}
                    </div>
                    {isMobile && tocOpen && (
                        <div
                            style={{
                                background: "#fff",
                                borderBottom: "1px solid #e8e4df",
                                padding: "0.875rem 1.25rem",
                                display: "flex",
                                flexDirection: "column",
                                gap: "2px",
                            }}
                        >
                            {tocItems.map((item) => {
                                const isActive = activeSection === item.id;
                                return (
                                    <button
                                        key={item.id}
                                        onClick={() => scrollTo(item.id)}
                                        style={{
                                            textAlign: "left",
                                            background: isActive ? "rgba(0,102,68,0.07)" : "transparent",
                                            border: "none",
                                            borderLeft: isActive ? "3px solid #006644" : "3px solid transparent",
                                            padding: "0.45rem 0.75rem",
                                            borderRadius: "0 5px 5px 0",
                                            cursor: "pointer",
                                            fontSize: "0.84rem",
                                            color: isActive ? "#006644" : "#6B7280",
                                            fontWeight: isActive ? 600 : 400,
                                            fontFamily: font,
                                            lineHeight: 1.4,
                                        }}
                                    >
                                        {item.label}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>

                <div
                    style={{
                        maxWidth: "1260px",
                        margin: "0 auto",
                        padding: isMobile ? "2rem 1.25rem" : "3rem 1.5rem 5rem",
                        display: "grid",
                        gridTemplateColumns: isMobile ? "1fr" : "220px 1fr 250px",
                        gap: isMobile ? "2rem" : "3.25rem",
                        alignItems: "start",
                    }}
                >
                    {!isMobile && (
                        <aside
                            style={{
                                position: "sticky",
                                top: "calc(var(--blog-sticky-offset) + 8px)",
                                alignSelf: "start",
                            }}
                        >
                            <p
                                style={{
                                    fontSize: "0.68rem",
                                    fontWeight: 700,
                                    letterSpacing: "0.13em",
                                    textTransform: "uppercase",
                                    color: "#374151",
                                    margin: "0 0 0.75rem",
                                    fontFamily: font,
                                }}
                            >
                                On this page
                            </p>
                            <nav style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                                {tocItems.map((item) => {
                                    const isActive = activeSection === item.id;
                                    return (
                                        <button
                                            key={item.id}
                                            onClick={() => scrollTo(item.id)}
                                            style={{
                                                textAlign: "left",
                                                border: "none",
                                                padding: "0.48rem 0.625rem 0.48rem 1.5rem",
                                                cursor: "pointer",
                                                fontSize: "0.84rem",
                                                fontFamily: font,
                                                lineHeight: 1.38,
                                                color: isActive ? "#006644" : "#6B7280",
                                                fontWeight: isActive ? 600 : 400,
                                                background: isActive ? "rgba(0,102,68,0.06)" : "transparent",
                                                borderRadius: "0 6px 6px 0",
                                            }}
                                        >
                                            {item.label}
                                        </button>
                                    );
                                })}
                            </nav>
                        </aside>
                    )}

                    <article style={{ minWidth: 0 }}>
                        <h1
                            style={{
                                fontSize: isMobile ? "1.85rem" : "2.5rem",
                                fontWeight: 700,
                                color: "#111827",
                                letterSpacing: "-0.025em",
                                lineHeight: 1.22,
                                margin: "0 0 1.5rem",
                                fontFamily: font,
                            }}
                        >
                            Common ISO 9001 Audit Findings in Manufacturing
                        </h1>

                        <div id="intro" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)" }}>
                            <p style={para(font)}>
                                Common ISO 9001 audit findings in manufacturing include outdated work instructions, missed
                                production checks, overdue calibration, gaps in batch traceability and corrective actions that
                                were closed before anyone checked whether they worked. I also look at how the factory approves
                                suppliers, verifies operator competence, releases products and controls rejected material.
                            </p>
                            <p style={para(font)}>
                                If I find a gauge with an overdue calibration label, I check the calibration register and the
                                inspection records. Which gauge was used, on what date and for which batch? Those records help
                                me decide what belongs in the audit report.
                            </p>
                            <p style={para(font)}>
                                In Assent Risk Management’s analysis of more than 2,400 findings from over 450 ISO 9001:2015
                                audits, clauses 7 and 8, covering support and operation, accounted for 47.5% of recorded
                                findings. The dataset included observations and nonconformities. On the factory floor, those two
                                areas often meet at the same workstation. The operator needs the current instruction, the right
                                competence and a suitable gauge to carry out a production check.{" "}
                                <a
                                    href="https://isocentral.org/resources/most-common-nonconformities-iso-9001-2015"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={linkStyle}
                                >
                                    Assent’s analysis of ISO 9001 audit findings
                                </a>
                                .
                            </p>
                        </div>

                        <div id="findings" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>What are common ISO 9001 audit findings in manufacturing?</h2>
                            <p style={para(font)}>
                                These examples show what I might find and what I’d check before writing it up. The clause
                                references are to ISO 9001:2026. For each job I sample, I also check the relevant customer
                                requirements and the factory’s own procedures.{" "}
                                <a
                                    href="https://www.iso.org/standard/9001"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={linkStyle}
                                >
                                    ISO 9001 quality management system requirements
                                </a>
                                .
                            </p>

                            <div
                                style={{
                                    backgroundColor: "#ffffff",
                                    borderRadius: "14px",
                                    border: "1px solid #e5e7eb",
                                    overflowX: "auto",
                                    margin: "1.5rem 0",
                                    boxShadow: "0 4px 14px rgba(0,0,0,0.03)",
                                }}
                            >
                                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", minWidth: "760px" }}>
                                    <thead>
                                        <tr style={{ backgroundColor: "#0d1117", color: "#ffffff" }}>
                                            {[
                                                "Finding area",
                                                "What it can look like on the factory floor",
                                                "What I would check",
                                            ].map((heading) => (
                                                <th key={heading} style={{ padding: "0.9rem 1.1rem", fontSize: "0.85rem", fontWeight: 600 }}>
                                                    {heading}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {findingRows.map((row, idx) => (
                                            <tr
                                                key={row.area}
                                                style={{
                                                    borderTop: "1px solid #e5e7eb",
                                                    backgroundColor: idx % 2 === 1 ? "#faf8f5" : "#ffffff",
                                                }}
                                            >
                                                <td
                                                    style={{
                                                        padding: "1rem 1.1rem",
                                                        fontSize: "0.92rem",
                                                        color: "#00472f",
                                                        fontWeight: 700,
                                                        verticalAlign: "top",
                                                    }}
                                                >
                                                    {row.area}
                                                </td>
                                                <td
                                                    style={{
                                                        padding: "1rem 1.1rem",
                                                        fontSize: "0.92rem",
                                                        color: "#374151",
                                                        lineHeight: 1.65,
                                                        verticalAlign: "top",
                                                    }}
                                                >
                                                    {row.look}
                                                </td>
                                                <td
                                                    style={{
                                                        padding: "1rem 1.1rem",
                                                        fontSize: "0.92rem",
                                                        color: "#374151",
                                                        lineHeight: 1.65,
                                                        verticalAlign: "top",
                                                    }}
                                                >
                                                    {row.check}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div id="checklist" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>Free ISO 9001 manufacturing audit checklist</h2>
                            <p style={para(font)}>
                                Use the checklist to prepare questions for your next shop-floor audit and decide which jobs,
                                shifts and records to sample.{" "}
                                <Link href={MANUFACTURING_URL} style={linkStyle}>
                                    Get the free manufacturing audit checklists
                                </Link>
                                .
                            </p>
                            <div
                                style={{
                                    background: "linear-gradient(145deg, #f4fbf7 0%, #ffffff 55%, #f8fafc 100%)",
                                    borderRadius: "1.1rem",
                                    border: "1px solid rgba(0,102,68,0.18)",
                                    padding: isMobile ? "1.5rem 1.25rem" : "2rem 2rem",
                                    margin: "1.5rem 0 0",
                                    boxShadow: "0 8px 28px rgba(0,102,68,0.08)",
                                }}
                            >
                                <h3 style={{ margin: "0 0 0.75rem", fontSize: isMobile ? "1.25rem" : "1.45rem", fontWeight: 600, color: "#111827" }}>
                                    Start with the manufacturing checklist collection
                                </h3>
                                <p style={{ ...para(font), margin: "0 0 1.25rem" }}>
                                    Download ISO 9001, ISO 14001 and ISO 45001 manufacturing checklists for traceability, calibration,
                                    safety controls, waste and corrective actions.
                                </p>
                                <Link
                                    href={MANUFACTURING_URL}
                                    style={{
                                        display: "inline-block",
                                        background: "#006644",
                                        color: "#fff",
                                        padding: "0.85rem 1.5rem",
                                        borderRadius: "999px",
                                        fontWeight: 700,
                                        fontSize: "0.85rem",
                                        textDecoration: "none",
                                        letterSpacing: "0.04em",
                                        textTransform: "uppercase",
                                    }}
                                >
                                    Get the free checklists
                                </Link>
                            </div>
                        </div>

                        <div id="nonconformity" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>When does a shop-floor issue become a nonconformity?</h2>
                            <p style={para(font)}>
                                I raise a nonconformity when the evidence shows that an applicable requirement was missed. An
                                overdue gauge label gives me a reason to follow the inspection trail. If the factory had already
                                withdrawn the gauge and the inspection record shows that an in-date replacement was used, I have
                                evidence that the control worked for the job I sampled. If the inspection record shows that the
                                overdue gauge was used for final acceptance, I check that against the factory’s calibration
                                procedure.{" "}
                                <Link href="/blog/audit-findings-vs-nonconformities" style={linkStyle}>
                                    The difference between an audit finding and a nonconformity
                                </Link>
                                .
                            </p>
                            <p style={para(font)}>
                                The same reasoning applies at dispatch. If a batch shipped before a required test was complete, I
                                examine the release decision under clause 8.6. If it failed a test and still returned to available
                                stock, I examine how the factory controlled the rejected product under clause 8.7. Identifying the
                                specific failure helps the process owner investigate the right part of the workflow.
                            </p>
                        </div>

                        <div id="writing" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>What does a well-written manufacturing audit finding look like?</h2>
                            <p style={para(font)}>For the gauge example, I’d write the finding this way.</p>
                            <blockquote
                                style={{
                                    margin: "0 0 1.25rem",
                                    padding: "1.1rem 1.25rem",
                                    background: "#ffffff",
                                    border: "1px solid #e5e7eb",
                                    borderLeft: "4px solid #006644",
                                    borderRadius: "8px",
                                    color: "#1f2937",
                                    fontSize: "0.98rem",
                                    lineHeight: 1.75,
                                    fontFamily: font,
                                }}
                            >
                                Inspection procedure QA-07 requires gauges used for final acceptance to be within their
                                calibration interval. The calibration register showed that gauge G-17 was due for calibration on
                                4 November. Final inspection record IR-526 showed that G-17 was used on 8 November to accept
                                batch B-526. The gauge was used outside the required calibration interval.
                            </blockquote>
                            <p style={para(font)}>
                                That statement gives the process owner the requirement, the evidence and the specific gap. They
                                can locate the gauge, retrieve the inspection record and begin assessing which measurements and
                                batches may be affected.{" "}
                                <a
                                    href="https://committee.iso.org/files/live/sites/tc176/files/PDF%20APG%20New%20Disclaimer%2012-2023/ISO-TC%20176-TF_APG-DocumentNonconformity.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={linkStyle}
                                >
                                    Auditing Practices Group guidance on documenting a nonconformity
                                </a>
                                .
                            </p>
                            <p style={para(font)}>
                                I keep the record references with the finding when{" "}
                                <Link href="/blog/how-to-write-an-iso-internal-audit-report-that-matters" style={linkStyle}>
                                    writing an ISO internal audit report the process owner can act on
                                </Link>
                                .
                            </p>
                        </div>

                        <div id="repeat" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>How do you stop the same manufacturing audit findings coming back?</h2>
                            <p style={para(font)}>
                                With the gauge example, the immediate priority is to take it out of use and assess which
                                inspection results or batches may be affected. I work with the process owner to understand how it
                                stayed available after its due date. Who received the calibration reminder? Who was responsible
                                for withdrawing the gauge? Could an operator still select it on the final inspection record?
                            </p>
                            <p style={para(font)}>
                                Once we know what allowed the lapse, I agree how we’ll check the corrective action. If the
                                factory changes how overdue gauges are withdrawn, I’d follow an instrument through its next
                                calibration deadline and sample inspection records from the affected shifts. I want to see when
                                the gauge was withdrawn, what replaced it and which instrument the operator actually used.{" "}
                                <Link href="/blog/corrective-actions-after-an-internal-audit-findings-to-closure" style={linkStyle}>
                                    Taking a corrective action from finding to closure
                                </Link>
                                .
                            </p>
                            <p style={para(font)}>
                                If another line or plant uses the same calibration procedure, I check whether the same gap could
                                occur there. That can change the next audit’s scope. I might sample the shift that uses the gauge
                                at final release or revisit a plant that manages calibration through the same system.{" "}
                                <Link href="/blog/risk-based-auditing-in-manufacturing" style={linkStyle}>
                                    Prioritising checks through risk-based auditing in manufacturing
                                </Link>
                                .
                            </p>
                        </div>

                        <div id="iaudit" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>Track manufacturing audit findings in iAudit Global</h2>
                            <p style={para(font)}>
                                Take one open finding from your factory and follow it through in iAudit Global. Capture the
                                evidence at the production line, record the issue in the nonconformity register and track the
                                corrective action through to verification. If you oversee more than one plant, use the multi-site
                                dashboards to review findings across locations.{" "}
                                <Link href={MANUFACTURING_URL} style={linkStyle}>
                                    Explore iAudit Global’s manufacturing audit software
                                </Link>
                                .
                            </p>
                            <p style={para(font)}>
                                Use a finding from your last factory audit to test the workflow. No credit card is required to{" "}
                                <Link href="/pricing" style={linkStyle}>
                                    start your 14-day free trial
                                </Link>
                                . If your team is dealing with the same finding across several shifts or sites, bring an example
                                to a{" "}
                                <Link href="/contact" style={linkStyle}>
                                    walkthrough with our ISO auditors and product specialists
                                </Link>
                                .
                            </p>

                            <div
                                style={{
                                    backgroundColor: "#ffffff",
                                    border: "1px solid #cce3d8",
                                    borderRadius: "1rem",
                                    padding: isMobile ? "1.5rem 1.25rem" : "2rem 2.25rem",
                                    margin: "2rem 0",
                                    boxShadow: "0 4px 20px rgba(0,102,68,0.06)",
                                }}
                            >
                                <h3
                                    style={{
                                        margin: "0 0 0.75rem",
                                        fontSize: isMobile ? "1.25rem" : "1.45rem",
                                        fontWeight: 700,
                                        color: "#111827",
                                        lineHeight: 1.3,
                                    }}
                                >
                                    Follow one factory finding through to verification
                                </h3>
                                <p style={{ margin: "0 0 1.25rem", fontSize: "0.98rem", color: "#4B5563", lineHeight: 1.75 }}>
                                    Capture the evidence, record the nonconformity and keep the corrective action visible until it
                                    is checked.
                                </p>
                                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
                                    <Link
                                        href="/pricing"
                                        style={{
                                            display: "inline-block",
                                            background: "#006644",
                                            color: "#fff",
                                            padding: "0.85rem 1.5rem",
                                            borderRadius: "999px",
                                            fontWeight: 700,
                                            fontSize: "0.85rem",
                                            textDecoration: "none",
                                            letterSpacing: "0.04em",
                                            textTransform: "uppercase",
                                        }}
                                    >
                                        Start 14-Day Free Trial
                                    </Link>
                                    <Link
                                        href="/contact"
                                        style={{
                                            display: "inline-block",
                                            background: "transparent",
                                            color: "#006644",
                                            border: "1px solid #006644",
                                            padding: "0.85rem 1.5rem",
                                            borderRadius: "999px",
                                            fontWeight: 700,
                                            fontSize: "0.85rem",
                                            textDecoration: "none",
                                            letterSpacing: "0.04em",
                                            textTransform: "uppercase",
                                        }}
                                    >
                                        Arrange a Walkthrough
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </article>

                    {!isMobile && (
                        <aside style={{ position: "sticky", top: "calc(var(--blog-sticky-offset) + 8px)", alignSelf: "start" }}>
                            <div
                                style={{
                                    background: "#fff",
                                    borderRadius: "1.1rem",
                                    border: "1px solid #e8e4df",
                                    padding: "1.75rem 1.5rem",
                                    textAlign: "center",
                                }}
                            >
                                <div
                                    style={{
                                        width: "72px",
                                        height: "72px",
                                        borderRadius: "50%",
                                        overflow: "hidden",
                                        margin: "0 auto 0.875rem",
                                        position: "relative",
                                        background: "linear-gradient(135deg, #002e1d, #006644)",
                                    }}
                                >
                                    <Image
                                        src="/images/mathew-chiweda.webp"
                                        alt="Mathew Chiweda"
                                        fill
                                        sizes="72px"
                                        style={{ objectFit: "cover" }}
                                    />
                                </div>
                                <p style={{ margin: "0 0 0.3rem", fontWeight: 700, color: "#111827", fontSize: "1rem", fontFamily: font }}>
                                    <Link
                                        href="/author/mathew-chiweda"
                                        style={{ color: "#006644", textDecoration: "underline", textUnderlineOffset: "3px" }}
                                    >
                                        Mathew Chiweda
                                    </Link>
                                </p>
                                <p
                                    style={{
                                        margin: "0 0 1rem",
                                        fontSize: "0.68rem",
                                        fontWeight: 700,
                                        letterSpacing: "0.12em",
                                        textTransform: "uppercase",
                                        color: "#9CA3AF",
                                        fontFamily: font,
                                    }}
                                >
                                    Author
                                </p>
                                <p style={{ margin: "0 0 1.25rem", fontSize: "0.875rem", color: "#6B7280", lineHeight: 1.7, fontFamily: font }}>
                                    Mathew Chiweda is a PDCA ISO Audit Specialist and Co-founder of iAudit Global. With extensive experience across quality, health and safety, environmental management and auditing, he supports organisations in implementing practical management systems and improving audit performance.
                                </p>
                                <Link
                                    href="/contact"
                                    style={{
                                        display: "block",
                                        background: "#006644",
                                        color: "#fff",
                                        padding: "0.75rem 1rem",
                                        borderRadius: "999px",
                                        fontWeight: 700,
                                        fontSize: "0.75rem",
                                        textDecoration: "none",
                                        letterSpacing: "0.08em",
                                        textTransform: "uppercase",
                                        fontFamily: font,
                                    }}
                                >
                                    Free consultation
                                </Link>
                            </div>
                        </aside>
                    )}
                </div>

                <div id="faq" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 8px)" }}>
                    <FAQAccordion items={faqItems} heading="Frequently Asked Questions" sparkleText="FAQ" />
                </div>
            </div>

            <CTA />
            <Footer />
        </div>
    );
}

function h2(font: string): React.CSSProperties {
    return {
        fontSize: "1.6rem",
        fontWeight: 600,
        color: "#111827",
        letterSpacing: "-0.018em",
        lineHeight: 1.28,
        margin: "0 0 0.85rem",
        fontFamily: font,
    };
}

function para(font: string): React.CSSProperties {
    return {
        fontSize: "0.98rem",
        color: "#374151",
        lineHeight: 1.85,
        margin: "0 0 1rem",
        fontFamily: font,
    };
}
