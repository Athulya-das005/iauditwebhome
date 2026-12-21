"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import FAQAccordion from "@/components/FAQAccordion";

const HERO_IMAGE = "/images/blog/internal-audit-programme-for-manufacturing-industry.jpg";
const MANUFACTURING_URL = "/industries/manufacturing-iso-audit-software";

const tocItems = [
    { id: "intro", label: "Introduction & TL;DR" },
    { id: "iso-requirements", label: "What ISO 9001 Requires" },
    { id: "processes", label: "Which Processes to Include" },
    { id: "frequency", label: "How Often to Audit Each Process" },
    { id: "example-programme", label: "Example Factory Programme" },
    { id: "checklists", label: "Free Manufacturing Checklists" },
    { id: "evidence", label: "Collecting Routine Evidence" },
    { id: "findings", label: "How Findings Change the Programme" },
    { id: "iaudit", label: "Run the Audit in iAudit Global" },
    { id: "faq", label: "Frequently Asked Questions" },
];

const programmeRows = [
    {
        process: "Purchasing and goods receipt",
        why: "A new heat-treatment provider has been approved.",
        when: "During the first deliveries under the new arrangement.",
        evidence:
            "Supplier approval scope, purchase specification revision, lot ID, treatment certificate and receiving decision.",
    },
    {
        process: "Production setup and shift handover",
        why: "Rework increased after a changeover.",
        when: "At the next affected changeover, on the shift where the increase occurred.",
        evidence:
            "Current work instruction, setup record, first-off inspection and the response to any failed check.",
    },
    {
        process: "Inspection and product release",
        why: "A previous audit found a gauge in use past its calibration due date.",
        when: "Once both shifts have worked under the revised control.",
        evidence:
            "Gauge ID and calibration status at the time of inspection, inspection results, release approval and any assessment of affected product.",
    },
    {
        process: "Batch traceability and dispatch",
        why: "The factory changed its lot-coding system.",
        when: "After material has passed through the revised workflow.",
        evidence:
            "Trace a dispatch back to its incoming material lot, then trace a selected incoming lot forward to the orders it supplied.",
    },
];

const reviewPoints = [
    {
        title: "Coverage achieved.",
        text: "Which priority processes, shifts and sites did we actually sample?",
    },
    {
        title: "Repeat findings.",
        text: "Where is the same control failing again, and is it shared with another line or location?",
    },
    {
        title: "Actions awaiting verification.",
        text: "Which changes are in place, and when can we see whether they work?",
    },
];

const faqItems = [
    {
        question: "1. What is an internal audit programme for manufacturing?",
        answer: (
            <span>
                An internal audit programme sets out which factory processes I’ll audit over a defined period, when I’ll
                audit them, who will carry out the work and how findings will be followed up. For each individual audit, I
                define the objective, scope and criteria in the audit plan.
            </span>
        ),
    },
    {
        question: "2. Which processes should a manufacturing internal audit programme cover?",
        answer: (
            <span>
                I follow the product from order review and purchasing through goods receipt, production, inspection,
                release and dispatch. I also include support processes that affect product quality, such as maintenance,
                calibration, document control and operator competence. For outsourced work, I check how the factory
                specifies, approves and verifies what it receives.
            </span>
        ),
    },
    {
        question: "3. How often should manufacturers carry out ISO 9001 internal audits?",
        answer: (
            <span>
                ISO 9001 calls for audits at planned intervals. I set the frequency based on process importance, previous
                findings and changes in the factory, taking applicable customer or industry requirements into account. A
                new supplier or recurring defect may prompt me to bring an audit forward in the schedule.
            </span>
        ),
    },
    {
        question: "4. How do you decide which production shifts to audit?",
        answer: (
            <span>
                I look for differences in how shifts work, who supervises them and who can authorise product release. If
                the night shift handles incomplete deliveries through a different approval route, I schedule time to
                observe that route. I record which shifts and activities I actually sampled.
            </span>
        ),
    },
    {
        question: "5. Who should carry out a manufacturing internal audit?",
        answer: (
            <span>
                I choose an auditor who can assess the process competently and impartially. For a specialist process such
                as heat treatment, I might pair an auditor from another department with a technical specialist. The
                specialist helps interpret the production records, and the auditor evaluates the evidence against the
                agreed criteria.
            </span>
        ),
    },
    {
        question: "6. How should audit findings change the next audit programme?",
        answer: (
            <span>
                I use findings to decide which controls need another look. If a batch was accepted without its required
                link to a treatment certificate, I check where else the same receiving procedure is used. Once the team
                implements a change, I schedule a review of live deliveries and record who owns the follow-up.
            </span>
        ),
    },
    {
        question: "7. Where can I get a free manufacturing audit checklist?",
        answer: (
            <span>
                I’d start with iAudit Global’s ISO 9001 manufacturing checklist to prepare questions about production
                controls, batch traceability and calibration. The collection also includes ISO 14001 and ISO 45001
                checklists.{" "}
                <Link href={MANUFACTURING_URL} style={{ color: "#006644", fontWeight: 600, textDecoration: "underline" }}>
                    Get the free manufacturing audit checklists
                </Link>
                .
            </span>
        ),
    },
];

const linkStyle: React.CSSProperties = { color: "#006644", fontWeight: 600, textDecoration: "underline" };

export default function InternalAuditProgrammeForManufacturingBlogContent() {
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
                        alt="How to Build an Internal Audit Programme for Manufacturing"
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
                            How to Build an Internal Audit Programme for Manufacturing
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
                                    I build a manufacturing audit programme around the processes that affect product quality. I use
                                    process importance, previous findings and operational changes to set priorities. Then I assign an
                                    auditor, schedule time to observe production and use evidence from relevant shifts to plan
                                    verification and decide what to audit next.
                                </p>
                            </div>

                            <p style={para(font)}>
                                Suppose a new heat-treatment supplier sends its first batch to your factory. The purchase order lists
                                the current specification, and the supplier sends a treatment certificate with the parts. When the
                                batch arrives on the night shift, can the person receiving it match that certificate to the lot? What
                                happens if the records don’t match?
                            </p>
                            <p style={para(font)}>
                                That’s the sort of question I start with when building a manufacturing internal audit programme. I
                                follow the work through the factory, identify where a control could fail and schedule the audit when I
                                can see that control in use. For each audit, I want to know what we’re checking, why it matters, who
                                will do it and what might bring the audit forward.
                            </p>
                        </div>

                        <div id="iso-requirements" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>What does ISO 9001 require from an internal audit programme?</h2>
                            <p style={para(font)}>
                                Clause 9.2 of ISO 9001 requires internal audits at planned intervals. Those audits assess whether the
                                quality management system meets the organisation’s own requirements and the applicable ISO 9001
                                requirements, and whether the system is effectively implemented and maintained. The programme should
                                cover frequency, methods, responsibilities, planning and reporting.
                            </p>
                            <p style={para(font)}>
                                When I set up a programme, I consider the importance of each process, the results of previous audits
                                and changes affecting the organisation. For each audit, I define its objective, scope and criteria, then
                                assign someone who can assess the work impartially. I make sure the relevant managers receive the
                                results and that we keep a record of what was audited and what we found. I use{" "}
                                <a
                                    href="https://www.iso.org/standard/19011"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={linkStyle}
                                >
                                    ISO 19011 guidance on managing audit programmes
                                </a>{" "}
                                to shape how that works in practice.
                            </p>
                            <p style={para(font)}>
                                The programme sets out the audits across a period. The individual audit plan sets the scope and method
                                for a particular audit. The checklist gives the auditor questions and evidence prompts to use during
                                that audit. I use all three when planning a factory audit, because each answers a different question.
                            </p>
                        </div>

                        <div id="processes" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>Which manufacturing processes should you include?</h2>
                            <p style={para(font)}>
                                I start with a product or order and follow it through the factory. That usually takes me from customer
                                requirements and purchasing to goods receipt, production, inspection, release and dispatch. I then map
                                the supporting processes that affect the work, such as document control, maintenance, calibration and
                                operator competence. I include design and central functions where they fall within the scope of the
                                quality management system.
                            </p>
                            <p style={para(font)}>
                                I pay particular attention to what passes from one team to the next. In the heat-treatment example,
                                purchasing sends the specification to the supplier. Goods receipt matches the certificate to the
                                incoming lot. Production needs to know which material it can use, and quality needs to know what
                                evidence supports release. I can follow one batch through those decisions and see whether the
                                information arrived where it was needed.
                            </p>
                            <p style={para(font)}>
                                For outsourced work, my internal audit starts with the controls the factory owns. I check how it
                                approved the supplier, communicated the specification and accepted the returned parts. If I need to see
                                how the supplier performs and controls the treatment itself, I can plan a supplier audit. The depth of
                                that check depends on the process and the consequences of failure.{" "}
                                <a
                                    href="https://committee.iso.org/files/live/sites/tc176/files/PDF%20APG%20New%20Disclaimer%2012-2023/ISO-TC%20176-TF_APG-ExternalProviders.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={linkStyle}
                                >
                                    Auditing Practices Group guidance on procurement and supply-chain audits
                                </a>
                                .
                            </p>
                        </div>

                        <div id="frequency" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>How often should you audit each process?</h2>
                            <p style={para(font)}>
                                I use a rolling 12-month view to organise the work, then set the frequency according to the process
                                and the applicable requirements. A recent change, a repeat finding or a serious consequence if a check
                                fails can all justify an earlier audit. I record the reason so the next person reviewing the programme
                                can see what drove the decision.{" "}
                                <a
                                    href="https://www.iso.org/files/live/sites/tc176sc2/files/documents/ISO%209001%20Auditing%20Practices%20Group%20docs/Auditing%20to%20ISO%209001%202015/APG-InternalAudit2015.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={linkStyle}
                                >
                                    ISO 9001 Auditing Practices Group guidance on internal audits
                                </a>
                                .
                            </p>
                            <p style={para(font)}>
                                Suppose rework increases after a changeover. I’d schedule time at the next changeover on the affected
                                shift. I want to see how the operator sets up the line, who checks the first part and what happens if
                                it falls outside tolerance. The rework figures tell me where to look. The work and records I examine
                                tell me what I can report. That’s how I apply{" "}
                                <Link href="/blog/risk-based-auditing-in-manufacturing" style={linkStyle}>
                                    risk-based auditing on the factory floor
                                </Link>
                                .
                            </p>
                            <p style={para(font)}>
                                I also give the programme room to move. If the line is idle on the planned date, I may be able to
                                review existing records, then return to observe the activity. I keep the outstanding check visible when
                                I update the{" "}
                                <Link href="/blog/how-to-schedule-an-effective-internal-audit-programme" style={linkStyle}>
                                    internal audit schedule
                                </Link>
                                .
                            </p>
                        </div>

                        <div id="example-programme" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>What does a manufacturing internal audit programme look like?</h2>
                            <p style={para(font)}>
                                Here’s an example of how I’d programme four audits for a factory running two shifts. The timing
                                follows the work I need to see.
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
                                                "Process or handover",
                                                "Why I would audit it",
                                                "When I would check",
                                                "Evidence I would sample",
                                            ].map((heading) => (
                                                <th key={heading} style={{ padding: "0.9rem 1.1rem", fontSize: "0.85rem", fontWeight: 600 }}>
                                                    {heading}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {programmeRows.map((row, idx) => (
                                            <tr
                                                key={row.process}
                                                style={{
                                                    borderTop: "1px solid #e5e7eb",
                                                    backgroundColor: idx % 2 === 1 ? "#faf8f5" : "#ffffff",
                                                }}
                                            >
                                                <td style={{ padding: "1rem 1.1rem", fontSize: "0.92rem", color: "#00472f", fontWeight: 700, verticalAlign: "top" }}>
                                                    {row.process}
                                                </td>
                                                <td style={{ padding: "1rem 1.1rem", fontSize: "0.92rem", color: "#374151", lineHeight: 1.65, verticalAlign: "top" }}>
                                                    {row.why}
                                                </td>
                                                <td style={{ padding: "1rem 1.1rem", fontSize: "0.92rem", color: "#374151", lineHeight: 1.65, verticalAlign: "top" }}>
                                                    {row.when}
                                                </td>
                                                <td style={{ padding: "1rem 1.1rem", fontSize: "0.92rem", color: "#374151", lineHeight: 1.65, verticalAlign: "top" }}>
                                                    {row.evidence}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <p style={para(font)}>
                                In the full programme, I would also record the assigned auditor, planned date or trigger, actual
                                coverage and a link to the audit result. For the purchasing audit, the individual plan would specify
                                the supplier, deliveries and receiving routes in scope, along with the purchasing specification and
                                receiving procedure I’ll use as criteria.
                            </p>
                        </div>

                        <div id="checklists" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>Free manufacturing audit checklists</h2>
                            <p style={para(font)}>
                                Once you’ve chosen a process to audit, use a checklist to prepare your questions and decide what to
                                sample. Start with ISO 9001 for quality audits. The same collection includes ISO 14001 and ISO 45001
                                checklists for environmental and occupational health and safety audits.{" "}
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

                        <div id="evidence" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>How do you collect evidence that reflects routine work?</h2>
                            <p style={para(font)}>
                                I ask the team to make the records available, then I choose the transactions I want to examine. For
                                the heat-treated batch, I’d start with a routine delivery to understand the process. If there was also
                                a delivery with missing paperwork or a lot reference that didn’t match, I’d look at that one too. I
                                want to see how the receiver made the decision, what they recorded and who could authorise the
                                material for use.
                            </p>
                            <p style={para(font)}>
                                A University of Johannesburg case study drew on interviews with 16 people and examined company audit
                                programmes and reports from 2017 to 2020. At the company studied, preparations made before audits made
                                it harder for auditors to obtain a representative sample of everyday work. I’d use that insight when
                                agreeing access with the factory. Have the evidence available, then give the auditor time to select
                                records and observe the process.{" "}
                                <a
                                    href="https://www.journal-aprie.com/article_159241.html"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={linkStyle}
                                >
                                    University of Johannesburg research on internal quality auditing
                                </a>
                                .
                            </p>
                            <p style={para(font)}>
                                Auditor selection matters here. For a specialist process, I want someone on the team who understands
                                how the work is done. In a small factory, I might pair an auditor from another department with a
                                technical specialist. The specialist can explain the process and help interpret the records. The
                                auditor evaluates the evidence and makes the finding. For questions to take onto the floor, start with
                                these examples of{" "}
                                <Link href="/blog/common-iso-9001-nonconformities-manufacturing" style={linkStyle}>
                                    common ISO 9001 nonconformities in manufacturing
                                </Link>
                                .
                            </p>
                        </div>

                        <div id="findings" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>How should findings change the next audit programme?</h2>
                            <p style={para(font)}>
                                Suppose I find that goods receipt accepted a batch without the required link between the lot and its
                                treatment certificate. The process owner needs to assess the affected material and investigate how it
                                was accepted. My next programme decision is where else that receiving control operates. If both shifts
                                use the same process, I want to know whether the gap extends beyond the delivery I sampled. Once the
                                team implements a change, I’ll set a follow-up for when there are live deliveries to examine. I record
                                who owns that check and when it’s due so we can{" "}
                                <Link href="/blog/how-to-track-internal-audit-findings" style={linkStyle}>
                                    track the finding through follow-up
                                </Link>
                                .
                            </p>
                            <p style={para(font)}>When I review the programme with management, I look at three things:</p>
                            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", margin: "0 0 1.25rem" }}>
                                {reviewPoints.map((item) => (
                                    <div
                                        key={item.title}
                                        style={{
                                            backgroundColor: "#ffffff",
                                            border: "1px solid #e5e7eb",
                                            borderLeft: "4px solid #006644",
                                            borderRadius: "8px",
                                            padding: "1rem 1.2rem",
                                        }}
                                    >
                                        <p style={{ margin: "0 0 0.3rem", fontWeight: 700, color: "#111827", fontSize: "0.98rem" }}>
                                            {item.title}
                                        </p>
                                        <p style={{ margin: 0, color: "#374151", fontSize: "0.95rem", lineHeight: 1.7 }}>{item.text}</p>
                                    </div>
                                ))}
                            </div>
                            <p style={para(font)}>
                                A team can complete four of four scheduled audits and still sample only five of six planned process
                                and shift combinations. I’d take the outstanding combination to management so we can agree when to
                                cover it and who needs to make the time available. That’s the kind of decision I want from a{" "}
                                <Link href="/blog/how-management-reviews-use-internal-audit-results" style={linkStyle}>
                                    management review of internal audit results
                                </Link>
                                .
                            </p>
                        </div>

                        <div id="iaudit" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>Run your next manufacturing audit in iAudit Global</h2>
                            <p style={para(font)}>
                                Take one row from your programme and run it in iAudit Global. Schedule the audit around the work you
                                need to observe, capture evidence from the shop floor and use the nonconformity register to track
                                findings and corrective actions. If you oversee several plants, multi-site dashboards help you review
                                findings across locations.{" "}
                                <Link href={MANUFACTURING_URL} style={linkStyle}>
                                    Explore iAudit Global’s manufacturing audit software
                                </Link>
                                .
                            </p>
                            <p style={para(font)}>
                                Use an audit from your own programme to test the workflow. No credit card is required to{" "}
                                <Link href="/pricing" style={linkStyle}>
                                    start your 14-day free trial
                                </Link>
                                .
                            </p>
                            <p style={para(font)}>
                                If you’re coordinating audits across shifts or sites, bring your current schedule to a{" "}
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
                                    Test one programme row on the shop floor
                                </h3>
                                <p style={{ margin: "0 0 1.25rem", fontSize: "0.98rem", color: "#4B5563", lineHeight: 1.75 }}>
                                    Schedule the audit, capture the evidence and keep findings visible through follow-up.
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
