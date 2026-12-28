"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import FAQAccordion from "@/components/FAQAccordion";

const HERO_IMAGE = "/images/blog/risk-based-audit-planning-how-to-prioritise-what-to-audit.jpg";
const APG_URL =
    "https://committee.iso.org/files/live/sites/tc176/files/PDF%20APG%20New%20Disclaimer%2012-2023/ISO-TC%20176-TF_APG-InternalAudit.pdf";

const tocItems = [
    { id: "intro", label: "Introduction & TL;DR" },
    { id: "what-is", label: "What Is Risk-Based Audit Planning?" },
    { id: "factors", label: "How I Decide What to Audit First" },
    { id: "example", label: "Planning Example" },
    { id: "same-score", label: "When Risk Scores Are Equal" },
    { id: "iaudit", label: "Manage Priorities in iAudit Global" },
    { id: "faq", label: "Frequently Asked Questions" },
];

const changeExamples = [
    "Introducing new machinery or software.",
    "Approving a new supplier.",
    "Outsourcing a critical activity.",
    "Changing production methods.",
    "Replacing experienced personnel.",
];

const priorityRows = [
    {
        process: "Production",
        situation: "Increasing rejection rates",
        controls: "Inconsistent inspection decisions",
        priority: "1 – High",
    },
    {
        process: "Warehouse",
        situation: "Two incorrect deliveries",
        controls: "Newly introduced barcode verification",
        priority: "2 – High",
    },
    {
        process: "Purchasing",
        situation: "Newly approved supplier",
        controls: "Additional incoming inspections",
        priority: "3 – Medium",
    },
    {
        process: "Document control",
        situation: "Stable performance",
        controls: "Established approval process",
        priority: "4 – Low",
    },
];

const scoreRows = [
    { process: "Product inspection", likelihood: "3", severity: "5", score: "15" },
    { process: "Warehouse dispatch", likelihood: "5", severity: "3", score: "15" },
];

const faqItems = [
    {
        question: "1. What factors determine internal audit priorities?",
        answer: (
            <span>
                Internal audit priorities are determined by process importance, potential consequences of failure,
                previous audit findings, operational changes, customer complaints, regulatory obligations and the
                effectiveness of existing controls.
            </span>
        ),
    },
    {
        question: "2. How do you calculate a risk score for audit planning?",
        answer: (
            <span>
                A common method involves multiplying the likelihood of a process failure by the severity of its
                consequences. The resulting score helps rank audit priorities. Existing controls and the reliability of
                available evidence should also influence the final decision.
            </span>
        ),
    },
    {
        question: "3. What is the difference between risk-based audit planning and traditional audit planning?",
        answer: (
            <span>
                Traditional audit planning often follows a fixed schedule or rotational approach. Risk-based audit
                planning adjusts audit priorities according to current risks, process performance, operational changes and
                emerging concerns.
            </span>
        ),
    },
    {
        question: "4. How do you prioritise audits when resources are limited?",
        answer: (
            <span>
                Organisations should account for mandatory audit commitments first, followed by processes with significant
                consequences, unreliable controls or recurring failures. Lower-priority audits may be rescheduled where
                justified, with the reasons documented.
            </span>
        ),
    },
    {
        question: "5. How should new processes be prioritised when there is no previous audit history?",
        answer: (
            <span>
                New processes should be assessed using their operational importance, complexity, potential failure
                consequences, employee competence and the reliability of newly implemented controls. An early audit may be
                appropriate once sufficient operational evidence becomes available.
            </span>
        ),
    },
    {
        question: "6. Can customer complaints influence internal audit priorities?",
        answer: (
            <span>
                Yes. Repeated complaints, serious product defects and increasing customer returns may indicate weaknesses
                in existing controls. These issues can justify bringing an audit forward or expanding its scope to
                investigate related processes.
            </span>
        ),
    },
    {
        question: "7. What should be documented when determining audit priorities?",
        answer: (
            <span>
                Organisations should record the risks considered, supporting evidence, assigned priority, reasons for the
                decision and planned audit timing. This helps demonstrate how audit resources have been allocated and
                provides a reference for future planning.
            </span>
        ),
    },
];

const linkStyle: React.CSSProperties = { color: "#006644", fontWeight: 600, textDecoration: "underline" };

export default function RiskBasedAuditPlanningBlogContent() {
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
                        alt="Risk-Based Audit Planning: How to Prioritise What to Audit"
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
                                9 Min Read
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
                            Risk-Based Audit Planning: How to Prioritise What to Audit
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
                                    Risk-based audit planning helps organisations prioritise internal audits according to the
                                    likelihood and consequences of process failures. Previous audit findings, operational changes,
                                    customer complaints, process performance and the effectiveness of existing controls should
                                    influence audit priorities. This approach helps organisations allocate their audit resources to
                                    areas requiring the greatest attention.
                                </p>
                            </div>

                            <p style={para(font)}>
                                Suppose I have one day available to carry out an internal audit and three departments requesting my
                                attention.
                            </p>
                            <p style={para(font)}>
                                The purchasing team has recently approved a new supplier. The production department has reported an
                                increase in rejected components. The warehouse has received two customer complaints about incorrect
                                deliveries.
                            </p>
                            <p style={para(font)}>Which process should I audit first?</p>
                            <p style={para(font)}>
                                Before making that decision, I would want to understand what could go wrong in each department, how
                                significant the consequences could be and what controls are already in place.
                            </p>
                            <p style={para(font)}>This is where risk-based audit planning becomes particularly useful.</p>
                        </div>

                        <div id="what-is" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>What Is Risk-Based Audit Planning?</h2>
                            <p style={para(font)}>
                                Risk-based audit planning is the process of determining audit priorities based on the risks
                                associated with an organisation&apos;s activities, processes and objectives.
                            </p>
                            <p style={para(font)}>
                                When planning internal audits, I want to understand where a failure could prevent the organisation
                                from meeting its customer, operational or compliance requirements.
                            </p>
                            <p style={para(font)}>
                                Clause 9.2.2 of ISO 9001 requires organisations to consider the importance of their processes,
                                changes affecting the organisation and the results of previous audits when establishing their audit
                                programme.
                            </p>
                            <p style={para(font)}>
                                The{" "}
                                <a href={APG_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                                    ISO 9001 Auditing Practices Group guidance on internal audits
                                </a>{" "}
                                also recommends giving priority to processes with higher levels of risk or nonconformities.
                            </p>
                        </div>

                        <div id="factors" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>How I Decide What to Audit First</h2>
                            <p style={para(font)}>
                                There are five factors I would consider when determining internal audit priorities.
                            </p>

                            <h3 style={h3(font)}>1. Assess the Consequences of Process Failure</h3>
                            <p style={para(font)}>My first question is always, “What happens if this process fails?”</p>
                            <p style={para(font)}>
                                An error in an internal document approval process may cause an administrative delay. An error in
                                product inspection could result in defective components reaching customers, contractual penalties or
                                a product recall.
                            </p>
                            <p style={para(font)}>
                                I would review the organisation&apos;s{" "}
                                <Link href="/blog/how-to-maintain-an-iso-9001-risk-register" style={linkStyle}>
                                    ISO 9001 risk register
                                </Link>{" "}
                                to understand how these consequences have been assessed and whether the assessment still reflects
                                current operations.
                            </p>

                            <h3 style={h3(font)}>2. Review Previous Audit Findings</h3>
                            <p style={para(font)}>
                                If a department has received the same nonconformity during two consecutive audits, I would want to
                                understand why the problem continues to occur.
                            </p>
                            <p style={para(font)}>
                                Was the root cause correctly identified? Was the corrective action implemented? Did anyone verify
                                whether it worked?
                            </p>
                            <p style={para(font)}>
                                This is one of the reasons why{" "}
                                <Link href="/blog/how-to-track-internal-audit-findings" style={linkStyle}>
                                    tracking internal audit findings
                                </Link>{" "}
                                is important when planning future audits.
                            </p>

                            <h3 style={h3(font)}>3. Identify Recent Operational Changes</h3>
                            <p style={para(font)}>
                                A process that performed consistently for several years can become a higher audit priority following
                                a significant change.
                            </p>
                            <p style={para(font)}>Examples include:</p>
                            <BulletList font={font} items={changeExamples} />
                            <p style={para(font)}>
                                Where a significant change has occurred, I would examine whether the associated risks have been
                                identified and whether the revised controls are working effectively.
                            </p>

                            <h3 style={h3(font)}>4. Examine Customer Complaints and Performance Data</h3>
                            <p style={para(font)}>
                                Performance data can reveal problems that have developed since the previous audit.
                            </p>
                            <p style={para(font)}>
                                I would review rejection rates, customer returns, delivery performance, equipment downtime and
                                recurring complaints.
                            </p>
                            <p style={para(font)}>
                                If a production rejection rate increases from 2% to 5%, I would want to establish whether product
                                quality has deteriorated or whether a recent improvement in inspection is identifying defects that
                                previously went undetected.
                            </p>
                            <p style={para(font)}>The answer would influence what I audit next.</p>

                            <h3 style={h3(font)}>5. Evaluate the Effectiveness of Existing Controls</h3>
                            <p style={para(font)}>
                                Two processes may carry similar risks while having very different levels of control.
                            </p>
                            <p style={para(font)}>
                                One may have automated verification, independent inspections and reliable monitoring. The other may
                                depend entirely on an operator remembering to complete a manual check.
                            </p>
                            <p style={para(font)}>
                                When{" "}
                                <Link href="/blog/how-to-audit-risk-based-thinking" style={linkStyle}>
                                    auditing risk-based thinking in ISO 9001
                                </Link>
                                , I look for evidence that the controls are consistently applied and achieving their intended
                                purpose.
                            </p>
                        </div>

                        <div id="example" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>Risk-Based Audit Planning Example</h2>
                            <p style={para(font)}>Let&apos;s return to the manufacturing company mentioned earlier.</p>
                            <p style={para(font)}>
                                After reviewing the available information, I establish that production inspectors on different shifts
                                are making inconsistent decisions about whether components meet the acceptance criteria.
                            </p>
                            <p style={para(font)}>
                                The warehouse has introduced barcode verification following the two incorrect deliveries. The
                                purchasing department has arranged additional inspections for the new supplier&apos;s first
                                deliveries.
                            </p>
                            <p style={para(font)}>Here is how I would initially prioritise the audits.</p>
                            <DataTable
                                headers={["Process", "Current situation", "Existing controls", "Audit priority"]}
                                rows={priorityRows.map((row) => [row.process, row.situation, row.controls, row.priority])}
                            />
                            <p style={para(font)}>
                                Assuming appropriate immediate action has been taken to contain any potentially defective products, I
                                would allocate my available audit day to production.
                            </p>
                            <p style={para(font)}>
                                I would examine the inspection criteria, measuring equipment, inspector competence and product
                                release records across both shifts.
                            </p>
                            <p style={para(font)}>
                                My objective would be to establish whether components meeting the same specifications are being
                                assessed consistently.
                            </p>
                            <p style={para(font)}>
                                I would then record the reasons behind these decisions when{" "}
                                <Link href="/blog/how-to-schedule-an-effective-internal-audit-programme" style={linkStyle}>
                                    scheduling the internal audit programme
                                </Link>
                                , ensuring the remaining processes have appropriate planned coverage.
                            </p>
                        </div>

                        <div id="same-score" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>What If Two Processes Have the Same Risk Rating?</h2>
                            <p style={para(font)}>
                                Suppose two processes both receive a risk score of 15 using a five-point likelihood and severity
                                matrix.
                            </p>
                            <DataTable
                                headers={["Process", "Likelihood", "Severity", "Risk score"]}
                                rows={scoreRows.map((row) => [row.process, row.likelihood, row.severity, row.score])}
                            />
                            <p style={para(font)}>Which one should receive audit priority?</p>
                            <p style={para(font)}>
                                I would examine how quickly each failure could be detected, the reliability of existing controls and
                                when each process was last independently verified.
                            </p>
                            <p style={para(font)}>I would also consider any applicable regulatory or contractual obligations.</p>
                            <p style={para(font)}>
                                A numerical risk score helps me compare processes. However, I still need to understand the
                                circumstances behind that score before committing my audit resources.
                            </p>
                        </div>

                        <div id="iaudit" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>How iAudit Global Helps Manage Audit Priorities</h2>
                            <p style={para(font)}>
                                When managing several departments or sites, it can be difficult to review historical findings,
                                outstanding corrective actions and upcoming audits across separate spreadsheets.
                            </p>
                            <p style={para(font)}>
                                With our{" "}
                                <Link href="/blog/iso-audit-programme-software" style={linkStyle}>
                                    ISO audit programme software
                                </Link>
                                , organisations can review audit history, identify recurring issues, monitor corrective actions and
                                manage audit schedules in one place.
                            </p>
                            <p style={para(font)}>
                                Having this information available makes it easier to establish which processes require attention
                                next.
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
                                    Review audit priorities against current risk
                                </h3>
                                <p style={{ margin: "0 0 1.25rem", fontSize: "0.98rem", color: "#4B5563", lineHeight: 1.75 }}>
                                    Keep findings, corrective actions and upcoming audits together so the next audit decision stays
                                    evidence-based.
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
