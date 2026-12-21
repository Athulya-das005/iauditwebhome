"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import FAQAccordion from "@/components/FAQAccordion";

const HERO_IMAGE = "/images/blog/what-should-you-check-in-supplier-audits-in-manufacturing.jpg";
const MANUFACTURING_URL = "/industries/manufacturing-iso-audit-software";

const tocItems = [
    { id: "intro", label: "Introduction & TL;DR" },
    { id: "checklist", label: "Supplier Audit Checklist" },
    { id: "checklists", label: "Free Manufacturing Checklists" },
    { id: "when", label: "When to Audit a Supplier" },
    { id: "before", label: "What to Ask for Beforehand" },
    { id: "trace", label: "How to Trace a Batch" },
    { id: "follow-up", label: "Follow Up on Findings" },
    { id: "iaudit", label: "Manage Findings in iAudit Global" },
    { id: "faq", label: "Frequently Asked Questions" },
];

const checklistRows = [
    {
        check: "Purchase requirements and drawing revisions",
        question: "Which specification did the operator use for this order?",
        evidence:
            "Match the purchase order and drawing revision to the job record and the instruction at the workstation.",
    },
    {
        check: "Production controls",
        question: "What does the operator check during setup and production?",
        evidence:
            "Observe the work. Compare setup records, first-off or in-process inspection results and any response to an out-of-tolerance result with the agreed controls.",
    },
    {
        check: "Material and batch traceability",
        question: "Can you trace this shipment back to the material and processing records?",
        evidence:
            "Follow the shipment label through the finished lot, job record and incoming material identification. Check how the links are retained when lots are split, combined or reworked.",
    },
    {
        check: "Equipment and calibration",
        question: "Which gauge was used, and was it suitable for this check?",
        evidence:
            "Take the gauge ID from the inspection record. Check its calibration status on the date of use and review how the supplier assesses affected product if a gauge is found out of tolerance.",
    },
    {
        check: "Operator competence",
        question: "Who is authorised to set up the process, inspect parts and release them?",
        evidence:
            "Check training or authorisation records for the people doing the work. Ask an operator to demonstrate what they do if a check fails.",
    },
    {
        check: "Final inspection and release",
        question: "What evidence allowed this batch to ship?",
        evidence:
            "Match inspection results to the acceptance criteria, find who authorised release and check that the shipment records identify the relevant lot.",
    },
    {
        check: "Rejected and reworked material",
        question: "What stops rejected parts from being shipped?",
        evidence:
            "Trace a recent rejection through the hold, the decision about what to do with the parts and any required approval or reinspection.",
    },
    {
        check: "Changes and subcontracted work",
        question: "How do you manage a change to the material, process, site or subcontractor?",
        evidence:
            "Examine a recent change. Check who authorised it, whether the customer was notified where required and how the current requirements reached any subcontractor.",
    },
    {
        check: "Complaints and corrective actions",
        question: "What changed after the last complaint about this part?",
        evidence:
            "Follow the complaint through containment, cause analysis and corrective action. Sample later batches to see whether the change worked.",
    },
    {
        check: "Packaging and dispatch",
        question: "How do you preserve the parts and keep them identifiable in transit?",
        evidence:
            "Compare the agreed packaging, labelling and preservation requirements with the packed product and shipment records.",
    },
];

const requestItems = [
    "The purchase order, current drawings or specifications, and any agreed inspection or release requirements.",
    "The production flow and inspection instructions, including any steps carried out by a subcontractor.",
    "Recent rejected lots, complaints, process changes and open corrective actions.",
    "The supplier’s approval scope and any certification we rely on for the work being purchased.",
];

const faqItems = [
    {
        question: "1. What is a supplier audit in manufacturing?",
        answer: (
            <span>
                A supplier audit examines how a supplier makes, inspects and releases products against the buyer’s agreed
                requirements. When the buyer or someone acting on its behalf carries it out, it’s a second-party audit. I
                focus on the site and processes responsible for the parts we buy.
            </span>
        ),
    },
    {
        question: "2. When should you audit a supplier under ISO 9001?",
        answer: (
            <span>
                ISO 9001 clause 8.4 requires manufacturers to evaluate, monitor and control external providers. I consider
                an audit when approving a new supplier or site, outsourcing a critical process or investigating recurring
                defects. I set the frequency and scope based on supplier performance, the risks of the work and applicable
                customer requirements.
            </span>
        ),
    },
    {
        question: "3. What documents should you request before a supplier audit?",
        answer: (
            <span>
                I ask for the purchase order, current drawings or specifications, process flow and inspection instructions.
                I also review recent rejects, complaints, process changes and open corrective actions. These records help
                me choose which production activities to observe and which batches to sample.
            </span>
        ),
    },
    {
        question: "4. What should a manufacturing supplier audit checklist include?",
        answer: (
            <span>
                I include checks for drawing revisions, production controls, operator competence, calibration, batch
                traceability, final release and rejected material. Where the supplier outsources work, I check how
                requirements reach the subcontractor. For each question, I add a prompt for the record, transaction or
                activity I want to examine.
            </span>
        ),
    },
    {
        question: "5. How do you verify batch traceability during a supplier audit?",
        answer: (
            <span>
                I select a shipped lot and trace it back through its release approval, inspection results and production
                records. For a heat-treated batch, I check the record connecting the shipment to the treatment run. If the
                shipping label and treatment certificate use different identifiers, I ask the supplier to show how those
                references are linked.
            </span>
        ),
    },
    {
        question: "6. How do you follow up on supplier audit findings?",
        answer: (
            <span>
                I record the unmet requirement and supporting evidence, then agree who will respond and when. If shipped
                parts could be affected, I ask the supplier to establish which lots are involved and what containment is in
                place. Once the change is implemented, I use later production records to verify the corrective action
                before closure.
            </span>
        ),
    },
    {
        question: "7. Where can I get a free checklist for a manufacturing supplier audit?",
        answer: (
            <span>
                Start with iAudit Global’s ISO 9001 manufacturing checklist for questions on production controls,
                traceability and calibration. Add the requirements from your purchase order, drawing and supplier quality
                agreement to tailor it to the visit.{" "}
                <Link href={MANUFACTURING_URL} style={{ color: "#006644", fontWeight: 600, textDecoration: "underline" }}>
                    Get the free manufacturing audit checklists
                </Link>
                .
            </span>
        ),
    },
];

const linkStyle: React.CSSProperties = { color: "#006644", fontWeight: 600, textDecoration: "underline" };

export default function WhatShouldYouCheckInSupplierAuditsInManufacturingBlogContent() {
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
                        alt="Manufacturing Supplier Audit Checklist for ISO 9001"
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
                            Manufacturing
                        </span>
                        <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
                            <span style={{ color: "rgba(255,255,255,0.9)", fontSize: "0.84rem", fontFamily: font }}>
                                December 21, 2026
                            </span>
                            <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.75rem" }}>●</span>
                            <span style={{ color: "rgba(255,255,255,0.9)", fontSize: "0.84rem", fontFamily: font }}>
                                11 Min Read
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
                            Supplier Audits in Manufacturing: What Should You Check?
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
                                    A manufacturing supplier audit checks whether a supplier meets the buyer’s quality requirements.
                                    Review drawing revisions, production controls, calibration, batch traceability and release
                                    records. Trace a shipped batch, examine how rejected parts were handled and verify corrective
                                    actions. Get the free ISO 9001 manufacturing audit checklist for your supplier visit.
                                </p>
                            </div>

                            <p style={para(font)}>
                                In a manufacturing supplier audit, I check how the supplier makes, inspects, traces and releases the
                                parts we buy. I usually pick a batch that has already shipped and ask to see the records behind its
                                release. Then I look at a recent batch that was rejected, held or reworked. That second example
                                shows me who makes the decision when a check fails and how the supplier keeps affected parts from
                                being shipped.
                            </p>
                        </div>

                        <div id="checklist" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>Manufacturing supplier audit checklist</h2>
                            <p style={para(font)}>
                                I adapt these questions to the part, process and supplier site in scope. Wherever possible, I ask
                                the supplier to show me a record from an actual order or demonstrate the check on the shop floor.
                                NIST’s guidance on supplier selection also highlights inspection records, lot control and how
                                suppliers handle rejected parts.{" "}
                                <a
                                    href="https://www.nist.gov/blogs/manufacturing-innovation-blog/8-ways-improve-your-supplier-selection-process"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={linkStyle}
                                >
                                    NIST’s guide to evaluating manufacturing suppliers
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
                                            {["What to check", "Question I ask", "Evidence I look for"].map((heading) => (
                                                <th key={heading} style={{ padding: "0.9rem 1.1rem", fontSize: "0.85rem", fontWeight: 600 }}>
                                                    {heading}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {checklistRows.map((row, idx) => (
                                            <tr
                                                key={row.check}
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
                                                    {row.check}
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
                                                    {row.question}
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
                                                    {row.evidence}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div id="checklists" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>Free manufacturing audit checklists</h2>
                            <p style={para(font)}>
                                If you’re preparing for a supplier visit, start with iAudit Global’s ISO 9001 manufacturing
                                checklist and add the requirements for the parts and processes you buy.{" "}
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

                        <div id="when" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>When should you audit a manufacturing supplier?</h2>
                            <p style={para(font)}>
                                When a buyer carries out or commissions an audit of a supplier, it’s a second-party audit. I use one
                                when I need evidence of how the supplier controls the work we’re buying. ISO 9001 clause 8.4 requires
                                manufacturers to evaluate, monitor and control external providers. A supplier audit is one tool I can
                                use alongside reviewing their performance and verifying what they deliver.{" "}
                                <a
                                    href="https://committee.iso.org/files/live/sites/tc176/files/PDF%20APG%20New%20Disclaimer%2012-2023/ISO-TC%20176-TF_APG-ExternalProviders.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={linkStyle}
                                >
                                    ISO 9001 guidance on auditing procurement and external providers
                                </a>
                                .
                            </p>
                            <p style={para(font)}>
                                I’d consider an audit when we approve a new supplier or site, outsource a critical process, see
                                repeat defects or learn that a supplier has changed how our part is made. I choose the method
                                according to the evidence I need and any applicable customer or sector requirements. A remote review
                                can help me examine approvals and inspection records. I plan a site visit when the decision depends
                                on seeing the line run, watching a check or tracing how material is segregated.
                            </p>
                            <p style={para(font)}>
                                Biocon gives a published example of how a manufacturer uses both approaches. In FY25, it reported
                                questionnaire-based quality assessments of 367 suppliers and 73 on-site audits focused on critical
                                suppliers.{" "}
                                <a
                                    href="https://www.biocon.com/docs/Biocon_Integrated_Annual_Report_2025.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={linkStyle}
                                >
                                    Biocon’s FY25 Integrated Annual Report
                                </a>
                                .
                            </p>
                        </div>

                        <div id="before" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>What should you ask for before the audit?</h2>
                            <p style={para(font)}>
                                I start by checking how our factory controls outsourced work. I want to know what purchasing sent,
                                which supplier site and process we approved, and what our receiving team checks when the parts
                                arrive. An unclear specification can send the audit down the wrong path before I’ve seen a single
                                part.
                            </p>
                            <p style={para(font)}>
                                Before the visit, I agree the site, part family, production steps and requirements we’ll audit. Then
                                I ask for the documents that will help me choose a sample:
                            </p>
                            <ul style={{ margin: "0 0 1.25rem", paddingLeft: "1.25rem", color: "#374151", lineHeight: 1.85 }}>
                                {requestItems.map((item) => (
                                    <li key={item} style={{ marginBottom: "0.55rem", fontSize: "0.98rem", fontFamily: font }}>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <p style={para(font)}>
                                I also ask when the relevant process will be running. If a particular shift handles the work or
                                makes the release decision, I arrange time to see it. A spike in rejects gives me a reason to look
                                more closely at a process and helps me identify which records to sample.{" "}
                                <Link href="/blog/common-iso-9001-nonconformities-manufacturing" style={linkStyle}>
                                    Common ISO 9001 nonconformities in manufacturing
                                </Link>
                                .
                            </p>
                        </div>

                        <div id="trace" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>How do you trace a batch during a supplier audit?</h2>
                            <p style={para(font)}>
                                Suppose we send steel components to a supplier for heat treatment. Our purchase specification
                                requires every shipped lot to be traceable to its treatment run and inspection results.
                            </p>
                            <p style={para(font)}>
                                I select lot L-247 from the dispatch records. I ask the supplier to show me the release approval, the
                                inspection results and the record connecting the lot to the treatment run. Then I trace it back to
                                the job instructions to check which specification the supplier worked to.
                            </p>
                            <p style={para(font)}>
                                The treatment certificate might list run HT-19, while the shipping paperwork lists lot L-247.
                                Different identifiers are common when a supplier uses its own production system. I need to see the
                                controlled record that connects them. If the supplier can show that link in an authorised job
                                record, I can verify traceability even when the two documents carry different references.
                            </p>
                            <p style={para(font)}>
                                If I’ve checked the relevant records and the link is missing, I’d write a finding along these lines:
                            </p>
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
                                The purchase specification requires each shipped lot to be traceable to its heat-treatment run. The
                                dispatch and release records identified lot L-247. The records reviewed contained no link between
                                L-247 and a treatment run.
                            </blockquote>
                            <p style={para(font)}>
                                That wording gives the supplier a specific issue to investigate. I’d then look at another lot or a
                                recent rework record to establish whether the same gap appears elsewhere.{" "}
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
                        </div>

                        <div id="follow-up" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>How do you follow up on supplier audit findings?</h2>
                            <p style={para(font)}>
                                At the closing meeting, I agree who will respond, when the response is due and what evidence I’ll
                                need to review. If the finding could affect parts already shipped, I ask the supplier to establish
                                which lots may be affected and what containment is in place. I record the purchase requirement,
                                batch references and evidence so the person investigating can retrace my steps.
                            </p>
                            <p style={para(font)}>
                                For the heat-treatment finding, the supplier might introduce a release check that requires staff to
                                confirm the lot-to-run link before dispatch. I’d review later shipments to see whether the check was
                                performed and whether I could retrieve the treatment and inspection records from the shipping label.
                                If we rely on a supplier scorecard, I still review any significant open finding individually before
                                making an approval recommendation.{" "}
                                <Link href="/blog/corrective-actions-after-an-internal-audit-findings-to-closure" style={linkStyle}>
                                    How to take a corrective action from finding to closure
                                </Link>
                                .
                            </p>
                        </div>

                        <div id="iaudit" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>Manage supplier audit findings with iAudit Global</h2>
                            <p style={para(font)}>
                                Take one upcoming supplier audit and run it in iAudit Global. Use a structured checklist to prepare
                                the visit, capture the records behind each finding and log nonconformities for corrective action.
                                When someone picks up the review later, they can start with the requirement and evidence you
                                recorded.{" "}
                                <Link href={MANUFACTURING_URL} style={linkStyle}>
                                    Explore iAudit Global’s manufacturing audit software
                                </Link>
                                .
                            </p>
                            <p style={para(font)}>
                                <Link href="/pricing" style={linkStyle}>
                                    Compare plans and start your 14-day free trial
                                </Link>
                                . No credit card is required. If you’d like to see how the workflow fits your supplier audit
                                programme, bring an example of an open finding to a{" "}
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
                                    Run one supplier audit from checklist to closure
                                </h3>
                                <p style={{ margin: "0 0 1.25rem", fontSize: "0.98rem", color: "#4B5563", lineHeight: 1.75 }}>
                                    Prepare the visit, capture the evidence and keep findings visible through follow-up.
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
