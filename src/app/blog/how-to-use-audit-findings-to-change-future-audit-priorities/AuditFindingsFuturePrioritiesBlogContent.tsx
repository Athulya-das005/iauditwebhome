"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import FAQAccordion from "@/components/FAQAccordion";

const HERO_IMAGE = "/images/blog/how-to-use-audit-findings-to-change-future-audit-priorities.jpg";
const APG_URL =
    "https://committee.iso.org/files/live/sites/tc176/files/PDF%20APG%20New%20Disclaimer%2012-2023/ISO-TC%20176-TF_APG-InternalAudit.pdf";

const tocItems = [
    { id: "intro", label: "Introduction & TL;DR" },
    { id: "why", label: "Why Previous Findings Matter" },
    { id: "priorities", label: "How I Determine Future Priorities" },
    { id: "programme", label: "How Findings Change the Programme" },
    { id: "closed", label: "Closed Findings and Future Audits" },
    { id: "iaudit", label: "Manage Findings in iAudit Global" },
    { id: "faq", label: "Frequently Asked Questions" },
];

const programmeActions = [
    "Bring the next audit forward.",
    "Increase the frequency of audits.",
    "Expand the audit scope.",
    "Include additional departments, locations or shifts.",
    "Change the sampling method.",
    "Arrange a targeted follow-up audit.",
];

const findingRows = [
    {
        finding: "Repeated product inspection failures",
        adjustment: "Bring forward the inspection audit and review different shifts",
    },
    {
        finding: "Ineffective corrective action",
        adjustment: "Arrange a targeted follow-up audit",
    },
    {
        finding: "Supplier approval failures",
        adjustment: "Expand the sample of recently approved suppliers",
    },
    {
        finding: "Incorrect dispatch verification",
        adjustment: "Examine other warehouses using the same process",
    },
    {
        finding: "Outdated work instructions",
        adjustment: "Review document distribution across affected departments",
    },
    {
        finding: "Isolated documentation error",
        adjustment: "Verify the correction and assess whether wider coverage is necessary",
    },
    {
        finding: "Consistently effective controls",
        adjustment: "Review whether the existing audit frequency remains appropriate",
    },
];

const faqItems = [
    {
        question: "1. How do previous audit findings affect future audit planning?",
        answer: (
            <span>
                Previous audit findings help identify processes requiring additional attention. They can influence audit
                frequency, scope, objectives, sampling methods and the allocation of audit resources.
            </span>
        ),
    },
    {
        question: "2. Does ISO 9001 require previous audit results to be considered?",
        answer: (
            <span>
                Yes. Clause 9.2.2 requires organisations to consider previous audit results alongside process importance
                and organisational changes when establishing their internal audit programme.
            </span>
        ),
    },
    {
        question: "3. Should every nonconformity trigger a follow-up audit?",
        answer: (
            <span>
                No. Some nonconformities can be verified through document reviews or supporting evidence. Significant,
                recurring or complex issues may require a dedicated follow-up audit.
            </span>
        ),
    },
    {
        question: "4. How should recurring audit findings affect audit frequency?",
        answer: (
            <span>
                Recurring findings may indicate ineffective corrective actions or weaknesses in existing controls. They
                can justify more frequent audits until improvements have been demonstrated and sustained.
            </span>
        ),
    },
    {
        question: "5. Can a closed audit finding still influence future audit priorities?",
        answer: (
            <span>
                Yes. Closed findings provide historical evidence of process weaknesses and can help identify similar
                risks across other departments, locations or activities.
            </span>
        ),
    },
    {
        question: "6. When should an audit finding lead to an expanded audit scope?",
        answer: (
            <span>
                An expanded audit scope may be appropriate when a finding involves shared procedures, equipment,
                software, suppliers or controls that could affect other areas of the organisation.
            </span>
        ),
    },
    {
        question: "7. Can positive audit results justify reducing audit frequency?",
        answer: (
            <span>
                Consistently satisfactory audit results, effective controls and stable process performance may justify
                longer audit intervals, provided applicable requirements and potential risks are considered.
            </span>
        ),
    },
];

const linkStyle: React.CSSProperties = { color: "#006644", fontWeight: 600, textDecoration: "underline" };

export default function AuditFindingsFuturePrioritiesBlogContent() {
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
                        alt="How to Use Audit Findings to Change Future Audit Priorities"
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
                            Internal Auditing
                        </span>
                        <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
                            <span style={{ color: "rgba(255,255,255,0.9)", fontSize: "0.84rem", fontFamily: font }}>
                                December 28, 2026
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
                            How to Use Audit Findings to Change Future Audit Priorities
                        </h1>

                        <div id="intro" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)" }}>
                            <div
                                style={{
                                    backgroundColor: "#ffffff",
                                    border: "1px solid #cce3d8",
                                    borderLeft: "5px solid #006644",
                                    borderRadius: "0.875rem",
                                    padding: "1.35rem 1.5rem",
                                    margin: "0 0 2rem",
                                    boxShadow: "0 3px 12px rgba(0,102,68,0.04)",
                                }}
                            >
                                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "0.5rem" }}>
                                    <span
                                        style={{
                                            fontSize: "0.72rem",
                                            fontWeight: 700,
                                            letterSpacing: "0.08em",
                                            textTransform: "uppercase",
                                            color: "#006644",
                                            background: "rgba(0,102,68,0.08)",
                                            padding: "2px 8px",
                                            borderRadius: "4px",
                                        }}
                                    >
                                        TL;DR
                                    </span>
                                    <span style={{ fontSize: "0.88rem", fontWeight: 700, color: "#111827" }}>Key Takeaway</span>
                                </div>
                                <p style={{ margin: 0, fontSize: "0.98rem", color: "#1f2937", lineHeight: 1.75 }}>
                                    Audit findings help organisations identify weaknesses in existing controls, recurring
                                    nonconformities and areas requiring further investigation. Previous audit results should
                                    influence audit priorities, frequency, scope and sampling decisions. Reviewing these findings
                                    when planning future audits helps organisations allocate resources effectively and determine
                                    whether corrective actions have delivered lasting improvements.
                                </p>
                            </div>

                            <p style={para(font)}>
                                Suppose I audit a warehouse in January and identify a problem with its dispatch verification
                                process.
                            </p>
                            <p style={para(font)}>
                                The warehouse manager investigates the issue, updates the procedure and implements a corrective
                                action. By March, I have verified its effectiveness and closed the finding.
                            </p>
                            <p style={para(font)}>
                                When I sit down to prepare the next audit programme, should that finding still influence my
                                decision?
                            </p>
                            <p style={para(font)}>In this particular situation, I would want to know one more thing.</p>
                            <p style={para(font)}>How many other warehouses are using the same dispatch process?</p>
                            <p style={para(font)}>
                                If four other locations are operating under the same arrangements, I have a good reason to review
                                my audit priorities.
                            </p>
                        </div>

                        <div id="why" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>Why Should Previous Audit Findings Influence Future Audits?</h2>
                            <p style={para(font)}>
                                When reviewing previous audit reports, I want to understand which controls have failed, why they
                                failed and whether similar problems could exist elsewhere in the organisation.
                            </p>
                            <p style={para(font)}>
                                Clause 9.2.2 of ISO 9001 requires organisations to consider previous audit results, the importance
                                of their processes and changes affecting the organisation when establishing an internal audit
                                programme.
                            </p>
                            <p style={para(font)}>
                                The{" "}
                                <a href={APG_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                                    ISO 9001 Auditing Practices Group guidance on internal audits
                                </a>{" "}
                                also recommends establishing a process for using past audit results when planning future internal
                                audits.
                            </p>
                            <p style={para(font)}>
                                One of the first documents I would review when preparing a new audit programme is the previous
                                year&apos;s{" "}
                                <Link href="/blog/how-to-build-an-audit-findings-register" style={linkStyle}>
                                    internal audit findings register
                                </Link>
                                .
                            </p>
                        </div>

                        <div id="priorities" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>How I Use Audit Findings to Determine Future Audit Priorities</h2>

                            <h3 style={h3(font)}>1. Identify Recurring Audit Findings</h3>
                            <p style={para(font)}>
                                Suppose a purchasing department received a nonconformity last year because several suppliers had
                                been used before completing the approval process.
                            </p>
                            <p style={para(font)}>
                                The corrective action was completed, and the finding was closed. Six months later, another audit
                                identifies the same problem with a different supplier.
                            </p>
                            <p style={para(font)}>
                                I would want to establish why the original corrective action failed to prevent recurrence.
                            </p>
                            <p style={para(font)}>
                                Depending on the circumstances, I may bring the next purchasing audit forward and examine a wider
                                sample of supplier approvals.
                            </p>

                            <h3 style={h3(font)}>2. Assess the Consequences of Each Finding</h3>
                            <p style={para(font)}>
                                A department with five minor documentation errors may require less immediate attention than a
                                department with one significant product inspection failure.
                            </p>
                            <p style={para(font)}>
                                When reviewing{" "}
                                <Link href="/blog/audit-findings-vs-nonconformities" style={linkStyle}>
                                    audit findings and nonconformities
                                </Link>
                                , I consider the potential consequences for customers, product quality, regulatory compliance and
                                business operations.
                            </p>
                            <p style={para(font)}>
                                The number of findings alone tells me very little about which process deserves priority.
                            </p>

                            <h3 style={h3(font)}>3. Review Corrective Action Effectiveness</h3>
                            <p style={para(font)}>
                                If a corrective action involved retraining employees, a completed training record confirms that
                                the training took place.
                            </p>
                            <p style={para(font)}>
                                I would still want to establish whether employees are consistently following the revised
                                procedure.
                            </p>
                            <p style={para(font)}>
                                When reviewing{" "}
                                <Link
                                    href="/blog/corrective-actions-after-an-internal-audit-findings-to-closure"
                                    style={linkStyle}
                                >
                                    corrective actions after an internal audit
                                </Link>
                                , I distinguish between implementation and effectiveness. An outstanding effectiveness check may
                                justify an earlier follow-up or additional audit coverage.
                            </p>

                            <h3 style={h3(font)}>4. Check Whether the Same Problem Exists Elsewhere</h3>
                            <p style={para(font)}>
                                A finding raised against one department may have implications for several others.
                            </p>
                            <p style={para(font)}>
                                For example, if an auditor discovers that employees are working from an outdated drawing, I would
                                examine how revised drawings are distributed throughout the organisation.
                            </p>
                            <p style={para(font)}>
                                If production, purchasing and subcontractors receive drawings through the same document control
                                system, I would consider including those activities in future audits.
                            </p>

                            <h3 style={h3(font)}>5. Adjust the Internal Audit Programme</h3>
                            <p style={para(font)}>
                                Once I understand the significance of a finding, I would decide whether to:
                            </p>
                            <BulletList font={font} items={programmeActions} />
                            <p style={para(font)}>
                                I would record the reason for each decision when{" "}
                                <Link href="/blog/how-to-schedule-an-effective-internal-audit-programme" style={linkStyle}>
                                    updating the internal audit schedule
                                </Link>
                                , along with the person responsible and the planned review date.
                            </p>
                        </div>

                        <div id="programme" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>How Different Audit Findings Can Change Your Audit Programme</h2>
                            <p style={para(font)}>
                                The following examples illustrate how I would use previous audit findings to make future audit
                                planning decisions.
                            </p>
                            <DataTable
                                headers={["Previous audit finding", "How I would adjust the audit programme"]}
                                rows={findingRows.map((row) => [row.finding, row.adjustment])}
                            />
                            <p style={para(font)}>
                                The decision will depend on the significance of the finding, the reliability of existing controls
                                and any applicable regulatory or contractual requirements.
                            </p>
                        </div>

                        <div id="closed" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>Should a Closed Audit Finding Still Influence Future Audits?</h2>
                            <p style={para(font)}>Let&apos;s return to the warehouse example.</p>
                            <p style={para(font)}>
                                During the January audit, I discovered that employees could manually release customer orders
                                without obtaining the required supervisor approval.
                            </p>
                            <p style={para(font)}>
                                The warehouse introduced a revised approval process, and subsequent checks confirmed that it was
                                working effectively.
                            </p>
                            <p style={para(font)}>However, four other warehouses use the same dispatch software.</p>
                            <p style={para(font)}>
                                When{" "}
                                <Link href="/blog/how-to-manage-iso-audits-across-multiple-sites" style={linkStyle}>
                                    managing internal audits across multiple sites
                                </Link>
                                , I would want to establish whether those locations have the same manual release permissions.
                            </p>
                            <p style={para(font)}>
                                For the next audit, I would specifically sample manually released orders and compare supervisor
                                approval times against dispatch records.
                            </p>
                            <p style={para(font)}>
                                I can close a finding at one warehouse and still have a very good reason to audit the same process
                                at another location.
                            </p>
                        </div>

                        <div id="iaudit" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>Managing Audit Findings and Future Audit Priorities With iAudit Global</h2>
                            <p style={para(font)}>
                                When previous audit reports, corrective actions and follow-up records are stored in separate
                                spreadsheets and folders, identifying recurring problems across an organisation can be difficult.
                            </p>
                            <p style={para(font)}>
                                With our{" "}
                                <Link href="/blog/iso-audit-programme-software" style={linkStyle}>
                                    ISO audit programme software
                                </Link>
                                , organisations can review historical audit results, monitor corrective actions, identify
                                recurring findings and manage upcoming audits across multiple locations.
                            </p>
                            <p style={para(font)}>
                                Having this information available in one place helps me make more informed decisions about where
                                to focus the next audit.
                            </p>
                            <p style={para(font)}>
                                <Link href="/pricing" style={linkStyle}>
                                    Start a 14-day free trial of iAudit Global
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
                                    Use previous findings to plan the next audit
                                </h3>
                                <p style={{ margin: "0 0 1.25rem", fontSize: "0.98rem", color: "#4B5563", lineHeight: 1.75 }}>
                                    Keep findings, corrective actions and upcoming audits together so recurring issues can change
                                    future priorities.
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

function DataTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
    return (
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
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", tableLayout: "fixed" }}>
                <thead>
                    <tr style={{ backgroundColor: "#0d1117", color: "#ffffff" }}>
                        {headers.map((heading) => (
                            <th
                                key={heading}
                                style={{
                                    padding: "0.85rem 0.9rem",
                                    fontSize: "0.82rem",
                                    fontWeight: 600,
                                    whiteSpace: "normal",
                                }}
                            >
                                {heading}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, idx) => (
                        <tr
                            key={`${row[0]}-${idx}`}
                            style={{
                                borderTop: "1px solid #e5e7eb",
                                backgroundColor: idx % 2 === 1 ? "#faf8f5" : "#ffffff",
                            }}
                        >
                            {row.map((cell, cellIdx) => (
                                <td
                                    key={`${cell}-${cellIdx}`}
                                    style={{
                                        padding: "0.9rem",
                                        fontSize: "0.88rem",
                                        color: cellIdx === 0 ? "#00472f" : "#374151",
                                        fontWeight: cellIdx === 0 ? 700 : 400,
                                        lineHeight: 1.55,
                                        verticalAlign: "top",
                                        wordBreak: "break-word",
                                    }}
                                >
                                    {cell}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function BulletList({ items, font }: { items: string[]; font: string }) {
    return (
        <ul
            style={{
                margin: "0 0 1.15rem",
                paddingLeft: "1.25rem",
                color: "#374151",
                fontSize: "0.98rem",
                lineHeight: 1.85,
                fontFamily: font,
            }}
        >
            {items.map((item) => (
                <li key={item} style={{ marginBottom: "0.4rem" }}>
                    {item}
                </li>
            ))}
        </ul>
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

function h3(font: string): React.CSSProperties {
    return {
        fontSize: "1.2rem",
        fontWeight: 600,
        color: "#111827",
        letterSpacing: "-0.012em",
        lineHeight: 1.35,
        margin: "1.75rem 0 0.75rem",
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
