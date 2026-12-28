"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import FAQAccordion from "@/components/FAQAccordion";

const HERO_IMAGE = "/images/blog/how-to-build-a-risk-based-internal-audit-programme.jpg";

const tocItems = [
    { id: "intro", label: "Introduction & TL;DR" },
    { id: "what-is", label: "What Is a Risk-Based Programme?" },
    { id: "programme-plan-schedule", label: "Programme, Plan and Schedule" },
    { id: "iso-requirements", label: "What ISO 9001 Requires" },
    { id: "steps", label: "Six Practical Steps" },
    { id: "example", label: "Worked Example" },
    { id: "when-to-change", label: "When to Change the Programme" },
    { id: "effectiveness", label: "Is the Programme Effective?" },
    { id: "iaudit", label: "Manage the Programme in iAudit Global" },
    { id: "faq", label: "Frequently Asked Questions" },
];

const documentRows = [
    {
        document: "Audit programme",
        purpose: "Establishes the objectives, priorities and resources for audits over a defined period",
        example: "Reviewing service delivery risks across two branches during the first quarter",
    },
    {
        document: "Audit plan",
        purpose: "Defines how an individual audit will be conducted",
        example: "Reviewing amended bookings, interviewing dispatch staff and examining job records",
    },
    {
        document: "Audit schedule",
        purpose: "Establishes when audits will take place",
        example: "Auditing the North branch during the third week of January",
    },
];

const objectiveRows = [
    { element: "Audit scope", example: "Amended customer bookings at the North branch" },
    { element: "Audit criteria", example: "The company's booking procedure and agreed customer service requirements" },
    { element: "Audit objective", example: "Determine whether changes to customer addresses reach engineers before they travel" },
];

const programmeObjectives = [
    "Existing controls are managing significant operational risks.",
    "Recent process changes have been implemented effectively.",
    "Customer complaints are being investigated and resolved.",
    "Corrective actions from previous audits have prevented recurrence.",
    "Different sites are consistently following established procedures.",
    "Applicable statutory, regulatory and customer requirements are being met.",
];

const evidenceSources = [
    { source: "Risk register", lookFor: "Significant risks, existing controls and outstanding actions" },
    { source: "Previous audit reports", lookFor: "Recurring findings, unresolved issues and gaps in audit coverage" },
    { source: "Customer complaints", lookFor: "Repeated service failures and emerging problems" },
    { source: "Performance indicators", lookFor: "Deteriorating performance or unusual trends" },
    { source: "Operational changes", lookFor: "New equipment, software, suppliers or working methods" },
    { source: "Corrective action records", lookFor: "Actions that have been implemented but still require verification" },
    { source: "Management reviews", lookFor: "Concerns and priorities identified by senior management" },
];

const sampleEvidence = [
    "The customer's original booking.",
    "The date and time the amendment was requested.",
    "The information recorded by the customer service team.",
    "The instructions received by the engineer.",
    "The final service delivery record.",
    "Any related customer communication or complaint.",
];

const reviewTriggers = [
    "A significant customer complaint.",
    "A major or recurring nonconformity.",
    "The introduction of new equipment or technology.",
    "A change in regulatory requirements.",
    "A significant change in personnel or responsibilities.",
    "A decline in process performance.",
    "An ineffective corrective action.",
];

const exampleRows = [
    {
        activity: "North branch dispatch",
        reason: "New booking system and untested booking amendments",
        timing: "January, Week 3",
        hours: "8",
    },
    {
        activity: "South branch dispatch",
        reason: "Previous audit did not examine amended bookings",
        timing: "February, Week 2",
        hours: "4",
    },
    {
        activity: "Complaint handling",
        reason: "Establish how missed customer visits are investigated",
        timing: "February, Week 3",
        hours: "4",
    },
    {
        activity: "Temporary and cover staff",
        reason: "Employees working across both branches may follow different processes",
        timing: "March, Week 1",
        hours: "3",
    },
    {
        activity: "Corrective action follow-up",
        reason: "Verify whether agreed improvements are effective",
        timing: "March, Week 3",
        hours: "3",
    },
    {
        activity: "Contingency",
        reason: "Allow for unexpected changes or additional evidence requirements",
        timing: "Throughout the quarter",
        hours: "2",
    },
];

const effectivenessQuestions = [
    "Have we examined the processes that present the greatest risks?",
    "Have we investigated recurring nonconformities?",
    "Have corrective actions prevented similar problems from happening again?",
    "Have significant operational changes been independently assessed?",
    "Are there important areas where we still have insufficient evidence?",
];

const faqItems = [
    {
        question: "1. Can I build a risk-based internal audit programme without a formal risk register?",
        answer: (
            <span>
                Yes. I can use process maps, previous audit findings, customer complaints, performance data and operational
                changes to identify audit priorities. A risk register can make this information easier to manage, but I would
                also check whether the organisation&apos;s own procedures require one.
            </span>
        ),
    },
    {
        question: "2. Do I need a risk scoring matrix for internal audit planning?",
        answer: (
            <span>
                ISO 9001 does not prescribe a particular risk scoring method. A scoring matrix can help organisations compare
                processes consistently. For smaller organisations, a documented assessment explaining the importance of each
                process and the reasons behind its audit priority may be sufficient.
            </span>
        ),
    },
    {
        question: "3. Does ISO 9001 require every process to be audited annually?",
        answer: (
            <span>
                ISO 9001 requires internal audits at planned intervals. It does not prescribe an annual audit for every
                process. Organisations should determine appropriate intervals based on process importance, changes, previous
                audit results and any additional applicable requirements while ensuring adequate coverage of the QMS.
            </span>
        ),
    },
    {
        question: "4. Should I audit a process if the previous audit found no nonconformities?",
        answer: (
            <span>
                Yes, where the process remains significant or circumstances have changed. I would also review what the
                previous audit actually examined. A satisfactory result provides assurance within the scope and sample of that
                particular audit.
            </span>
        ),
    },
    {
        question: "5. Can a small business use a risk-based internal audit programme?",
        answer: (
            <span>
                Yes. A small business can manage its programme using a straightforward spreadsheet containing processes,
                risks, audit objectives, responsibilities, dates and follow-up requirements. It should also make suitable
                arrangements to maintain auditor competence, objectivity and impartiality.
            </span>
        ),
    },
    {
        question: "6. Can risk-based internal audits be conducted remotely?",
        answer: (
            <span>
                Yes, where the auditor can obtain sufficient and reliable evidence remotely. Document reviews, interviews and
                system demonstrations can often be conducted online. Processes involving physical operations, equipment or
                workplace conditions may require an on-site visit.
            </span>
        ),
    },
    {
        question: "7. How often should a risk-based internal audit programme be reviewed?",
        answer: (
            <span>
                I would establish regular review intervals based on the organisation&apos;s size, complexity and rate of
                change. A quarterly review may be suitable for some organisations. Significant incidents, operational changes,
                customer complaints or recurring findings may justify an earlier review.
            </span>
        ),
    },
];

const linkStyle: React.CSSProperties = { color: "#006644", fontWeight: 600, textDecoration: "underline" };

export default function RiskBasedInternalAuditProgrammeBlogContent() {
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
                        alt="How to Build a Risk-Based Internal Audit Programme"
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
                                13 Min Read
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
                            How to Build a Risk-Based Internal Audit Programme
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
                                    To build a risk-based internal audit programme, I start by identifying the processes that have the
                                    greatest impact on business performance, customer satisfaction and compliance. I review previous
                                    audit results, operational changes, complaints and existing controls before deciding what to audit,
                                    how much time to allocate and who should carry out the audit. I also allow time for follow-ups and
                                    review the programme whenever significant risks change.
                                </p>
                            </div>

                            <p style={para(font)}>
                                Suppose I have 24 hours of internal audit time available this quarter and two branches to audit.
                                Neither branch had a nonconformity during its previous dispatch audit.
                            </p>
                            <p style={para(font)}>
                                However, one branch has recently introduced a new booking system, while the other continues to use its
                                existing process.
                            </p>
                            <p style={para(font)}>Should I allocate 12 hours to each branch?</p>
                            <p style={para(font)}>
                                Before making that decision, I would want to know what the previous audits actually covered, what has
                                changed since then and what could go wrong if the new system fails.
                            </p>
                            <p style={para(font)}>
                                I would also want to know whether the previous auditor checked what happens when a customer changes a
                                booking after an engineer has already been assigned.
                            </p>
                            <p style={para(font)}>
                                Those questions are where I would start building a risk-based internal audit programme.
                            </p>
                        </div>

                        <div id="what-is" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>What Is a Risk-Based Internal Audit Programme?</h2>
                            <p style={para(font)}>
                                A risk-based internal audit programme is a structured approach to planning and managing internal audits
                                according to the risks, performance and importance of an organisation&apos;s processes.
                            </p>
                            <p style={para(font)}>
                                It helps determine which processes require greater attention, how frequently they should be audited,
                                what evidence should be examined and how audit resources should be allocated.
                            </p>
                            <p style={para(font)}>
                                When developing an internal audit programme, I want to understand where a failure could have the
                                greatest consequences for the organisation.
                            </p>
                            <p style={para(font)}>
                                For a manufacturing company, that might be the inspection and release of finished products. For a
                                construction business, it could be subcontractor management. For a service provider, it might be the
                                accuracy of information passed between customer service teams and field engineers.
                            </p>
                            <p style={para(font)}>
                                Each organisation will have different priorities, even when operating under the same ISO standard.
                            </p>
                        </div>

                        <div
                            id="programme-plan-schedule"
                            style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}
                        >
                            <h2 style={h2(font)}>What Is the Difference Between an Audit Programme, an Audit Plan and an Audit Schedule?</h2>
                            <p style={para(font)}>
                                These three terms are frequently used interchangeably. However, they serve different purposes.
                            </p>
                            <DataTable
                                headers={["Audit document", "Purpose", "Example"]}
                                rows={documentRows.map((row) => [row.document, row.purpose, row.example])}
                            />
                            <p style={para(font)}>
                                I normally establish the audit programme before finalising the schedule. Once I understand what needs to
                                be examined and why, I can make a more informed decision about how to{" "}
                                <Link href="/blog/how-to-schedule-an-effective-internal-audit-programme" style={linkStyle}>
                                    schedule an effective internal audit programme
                                </Link>
                                .
                            </p>
                        </div>

                        <div
                            id="iso-requirements"
                            style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}
                        >
                            <h2 style={h2(font)}>What Does ISO 9001 Require for a Risk-Based Internal Audit Programme?</h2>
                            <p style={para(font)}>Clause 9.2 of ISO 9001 establishes the requirements for internal auditing.</p>
                            <p style={para(font)}>
                                Organisations must conduct internal audits at planned intervals to determine whether their Quality
                                Management System (QMS) meets applicable requirements and is effectively implemented and maintained.
                            </p>
                            <p style={para(font)}>
                                When developing an internal audit programme, Clause 9.2.2 requires organisations to consider three
                                important factors.
                            </p>
                            <BulletList
                                font={font}
                                items={[
                                    "The importance of the processes being audited.",
                                    "Changes affecting the organisation.",
                                    "The results of previous audits.",
                                ]}
                            />
                            <p style={para(font)}>
                                The programme must also address audit frequency, methods, responsibilities, planning arrangements and
                                reporting.
                            </p>
                            <p style={para(font)}>
                                One important development under ISO 9001:2026 is the explicit requirement to define the objectives of
                                each individual audit alongside its scope and criteria.
                            </p>
                            <p style={para(font)}>
                                I find this particularly useful because an audit can have a clearly defined scope and still leave the
                                auditor uncertain about what they are expected to establish.
                            </p>
                            <p style={para(font)}>
                                For example, an audit of the dispatch department may have the following scope, criteria and objective.
                            </p>
                            <DataTable
                                headers={["Element", "Example"]}
                                rows={objectiveRows.map((row) => [row.element, row.example])}
                            />
                            <p style={para(font)}>The objective gives the auditor a specific question to answer.</p>
                            <p style={para(font)}>
                                ISO 19011:2026 provides further guidance on managing audit programmes, conducting audits, applying
                                auditing principles and evaluating auditor competence.
                            </p>
                        </div>

                        <div id="steps" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>How to Build a Risk-Based Internal Audit Programme Step by Step</h2>
                            <p style={para(font)}>
                                When developing a risk-based internal audit programme, I would work through the following six steps.
                            </p>

                            <h3 style={h3(font)}>Step 1. Establish the Objectives of Your Audit Programme</h3>
                            <p style={para(font)}>
                                Before selecting individual processes, I want to understand what management needs to know by the end of
                                the audit period.
                            </p>
                            <p style={para(font)}>Depending on the organisation, the objectives might include assessing whether:</p>
                            <BulletList font={font} items={programmeObjectives} />
                            <p style={para(font)}>
                                Returning to our example, I would establish an objective for the quarter around the organisation&apos;s
                                ability to manage amended bookings and prevent missed customer visits across both branches.
                            </p>
                            <p style={para(font)}>That gives me a clear basis for deciding which activities deserve audit time.</p>

                            <h3 style={h3(font)}>Step 2. Identify Your Processes and How They Interact</h3>
                            <p style={para(font)}>
                                I would then review the organisation&apos;s process map and identify the activities that contribute to
                                the delivery of its products or services.
                            </p>
                            <p style={para(font)}>
                                This is particularly important when several departments share responsibility for the same outcome.
                            </p>
                            <p style={para(font)}>
                                Consider what happens when a customer calls to change the address of a scheduled appointment.
                            </p>
                            <p style={para(font)}>
                                The customer service team updates the booking. The dispatch team assigns the amended job. The engineer
                                receives the instructions and travels to the customer&apos;s location.
                            </p>
                            <p style={para(font)}>
                                Each department could demonstrate that it followed its own procedure, yet the engineer could still
                                arrive at the wrong address.
                            </p>
                            <p style={para(font)}>
                                The failure may have occurred during the transfer of information between departments.
                            </p>
                            <p style={para(font)}>
                                For that reason, I would examine the entire booking process, including the points where information and
                                responsibilities move from one person to another.
                            </p>
                            <p style={para(font)}>
                                When{" "}
                                <Link href="/blog/how-to-manage-iso-audits-across-multiple-sites" style={linkStyle}>
                                    managing ISO audits across multiple sites
                                </Link>
                                , I would also check whether these handovers work differently at each location.
                            </p>

                            <h3 style={h3(font)}>Step 3. Review the Evidence Behind Each Risk</h3>
                            <p style={para(font)}>
                                An organisation&apos;s risk register is a useful starting point when developing a risk-based internal
                                audit programme.
                            </p>
                            <p style={para(font)}>
                                However, I would want to understand whether the risks recorded in that register still reflect current
                                operating conditions.
                            </p>
                            <p style={para(font)}>I would review information from several sources.</p>
                            <DataTable
                                headers={["Information source", "What I would look for"]}
                                rows={evidenceSources.map((row) => [row.source, row.lookFor])}
                            />
                            <p style={para(font)}>
                                Suppose the North branch has received several complaints about engineers arriving at incorrect
                                addresses since introducing its new booking system.
                            </p>
                            <p style={para(font)}>The previous audit reported no nonconformities.</p>
                            <p style={para(font)}>Would I consider the process low risk because of that audit result?</p>
                            <p style={para(font)}>
                                I would first examine the audit report and supporting evidence. If the auditor only sampled bookings
                                that had never been amended, the previous audit tells me very little about how the current problem is
                                being managed.
                            </p>
                            <p style={para(font)}>
                                This is also why{" "}
                                <Link href="/blog/how-to-maintain-an-iso-9001-risk-register" style={linkStyle}>
                                    maintaining an ISO 9001 risk register
                                </Link>{" "}
                                is important throughout the year. An outdated risk assessment can influence audit decisions long after
                                the circumstances have changed.
                            </p>

                            <h3 style={h3(font)}>Step 4. Decide How Each Process Should Be Audited</h3>
                            <p style={para(font)}>
                                Once I understand the risk, I can determine the most appropriate audit method.
                            </p>
                            <p style={para(font)}>
                                Some processes can be assessed through document reviews and interviews. Others require direct
                                observation, transaction sampling or a combination of methods.
                            </p>
                            <p style={para(font)}>
                                For the booking system example, I would select customer appointments that had been amended after an
                                engineer was assigned.
                            </p>
                            <p style={para(font)}>I would then examine:</p>
                            <BulletList font={font} items={sampleEvidence} />
                            <p style={para(font)}>There are two risks I need to consider here.</p>
                            <p style={para(font)}>The first is the operational risk of an engineer receiving incorrect information.</p>
                            <p style={para(font)}>
                                The second is the risk that my audit fails to identify the problem because I have selected an unsuitable
                                sample.
                            </p>
                            <p style={para(font)}>
                                I could examine 50 routine bookings and find no errors. A smaller, carefully selected sample of amended
                                bookings might reveal a weakness that requires immediate attention.
                            </p>
                            <p style={para(font)}>
                                The quality of the evidence I collect will influence the conclusions I can reasonably draw from the
                                audit.
                            </p>

                            <h3 style={h3(font)}>Step 5. Allocate Auditors, Time and Resources</h3>
                            <p style={para(font)}>
                                One of the practical challenges of building an internal audit programme is working within the resources
                                available.
                            </p>
                            <p style={para(font)}>
                                I would consider how much time is needed for each activity, including preparation, interviews, evidence
                                collection, reporting and follow-up.
                            </p>
                            <p style={para(font)}>I would also consider the competence and impartiality of the auditor.</p>
                            <p style={para(font)}>
                                An auditor reviewing a new booking system needs to understand how the process operates, how information
                                moves between users and what evidence would demonstrate that the controls are effective.
                            </p>
                            <p style={para(font)}>
                                Where possible, I would assign someone who is independent of the activity being examined.
                            </p>
                            <p style={para(font)}>
                                I would also reserve time for verifying corrective actions. If every available audit hour has already
                                been allocated to new audits, even a relatively straightforward follow-up can become difficult to
                                arrange.
                            </p>

                            <h3 style={h3(font)}>Step 6. Establish How the Audit Programme Will Be Reviewed</h3>
                            <p style={para(font)}>
                                Before approving the programme, I would agree on who is responsible for reviewing it, how often it will
                                be reviewed and what circumstances could justify a change.
                            </p>
                            <p style={para(font)}>These circumstances might include:</p>
                            <BulletList font={font} items={reviewTriggers} />
                            <p style={para(font)}>
                                I would record why an audit was brought forward, postponed or expanded, along with any effect that
                                decision has on the remaining programme.
                            </p>
                            <p style={para(font)}>
                                This gives management a clear understanding of how audit priorities have changed throughout the year.
                            </p>
                        </div>

                        <div id="example" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>Risk-Based Internal Audit Programme Example</h2>
                            <p style={para(font)}>
                                Let&apos;s return to the two branches and the 24 hours of audit time available for the first quarter.
                            </p>
                            <p style={para(font)}>
                                For this example, assume that the North branch has introduced a new booking system, the South branch
                                continues to use the existing system, and the previous audits at both locations only examined routine
                                bookings.
                            </p>
                            <p style={para(font)}>Here is how I would initially allocate the available time.</p>
                            <DataTable
                                headers={["Process or activity", "Reason for selection", "Planned timing", "Audit hours"]}
                                rows={[
                                    ...exampleRows.map((row) => [row.activity, row.reason, row.timing, row.hours]),
                                    ["Total", "", "", "24"],
                                ]}
                                emphasizeLast
                            />
                            <p style={para(font)}>
                                The hours in this example include preparation and reporting. They are illustrative and would need to be
                                adjusted according to the organisation&apos;s size, complexity and available resources.
                            </p>
                            <p style={para(font)}>
                                This quarter would form part of a wider internal audit programme covering the remaining processes and
                                applicable QMS requirements.
                            </p>
                            <p style={para(font)}>
                                You will notice that I have allocated twice as much time to the North branch dispatch process.
                            </p>
                            <p style={para(font)}>
                                That decision is based on the introduction of the new system, the potential consequences of incorrect
                                booking information and the limitations of the previous audit sample.
                            </p>
                            <p style={para(font)}>
                                I would still audit the South branch because I have the same unanswered question about amended bookings
                                at that location.
                            </p>
                        </div>

                        <div
                            id="when-to-change"
                            style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}
                        >
                            <h2 style={h2(font)}>When Should You Change a Risk-Based Internal Audit Programme?</h2>
                            <p style={para(font)}>
                                Suppose the South branch introduces the same booking system at the beginning of February, several weeks
                                earlier than originally planned.
                            </p>
                            <p style={para(font)}>
                                My initial programme allocated four hours to auditing that branch based on its existing operating
                                arrangements.
                            </p>
                            <p style={para(font)}>Those circumstances have now changed.</p>
                            <p style={para(font)}>
                                I would review the implementation date, establish when amended bookings will be available for
                                examination and consider bringing the audit forward.
                            </p>
                            <p style={para(font)}>
                                I could allocate the two contingency hours to the South branch, increasing its audit time from four to
                                six hours.
                            </p>
                            <p style={para(font)}>
                                The revised programme would still require 24 hours, and I would retain the three hours originally
                                allocated to corrective action follow-up.
                            </p>
                            <p style={para(font)}>
                                However, if no customers have amended a booking since the system was introduced, I may need to arrange
                                an additional check once suitable evidence becomes available.
                            </p>
                            <p style={para(font)}>
                                I would record that limitation in the audit report and agree on a date to revisit it.
                            </p>
                            <p style={para(font)}>
                                This is where{" "}
                                <Link href="/blog/how-to-track-internal-audit-findings" style={linkStyle}>
                                    tracking internal audit findings and follow-ups
                                </Link>{" "}
                                becomes particularly important. I want to be able to distinguish between a process that has been
                                successfully verified and one that still requires examination.
                            </p>
                        </div>

                        <div
                            id="effectiveness"
                            style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}
                        >
                            <h2 style={h2(font)}>How Do I Know Whether My Internal Audit Programme Is Effective?</h2>
                            <p style={para(font)}>
                                Completing 100% of the scheduled audits tells me that the planned activities have taken place.
                            </p>
                            <p style={para(font)}>It leaves several other questions unanswered.</p>
                            <BulletList font={font} items={effectivenessQuestions} />
                            <p style={para(font)}>
                                In our booking system example, I would want to know whether engineers are now receiving the correct
                                information when customers amend their appointments.
                            </p>
                            <p style={para(font)}>
                                I would examine subsequent booking records, review relevant customer complaints and investigate any
                                further missed visits.
                            </p>
                            <p style={para(font)}>
                                These are the types of results I would present during a{" "}
                                <Link href="/blog/how-management-reviews-use-internal-audit-results" style={linkStyle}>
                                    management review of internal audit results
                                </Link>
                                . They help management decide whether additional resources, changes to existing controls or further
                                audits are necessary.
                            </p>
                        </div>

                        <div id="iaudit" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>Managing a Risk-Based Internal Audit Programme With iAudit Global</h2>
                            <p style={para(font)}>
                                As an audit programme grows, keeping track of individual audits, changes to priorities, outstanding
                                findings and corrective actions can become increasingly difficult.
                            </p>
                            <p style={para(font)}>
                                You may have an audit schedule in one spreadsheet, a risk register in another, previous reports stored
                                in separate folders and corrective action updates spread across email conversations.
                            </p>
                            <p style={para(font)}>
                                When reviewing the next quarter&apos;s audit programme, someone has to bring all that information
                                together.
                            </p>
                            <p style={para(font)}>This is one of the reasons we developed iAudit Global.</p>
                            <p style={para(font)}>
                                Our{" "}
                                <Link href="/blog/iso-audit-programme-software" style={linkStyle}>
                                    ISO audit programme software
                                </Link>{" "}
                                allows organisations to define audit objectives, scope and criteria, manage audits across multiple
                                locations, collect evidence, analyse findings and track corrective actions through to verification.
                            </p>
                            <p style={para(font)}>
                                When I review an audit programme, I want to be able to understand why a particular audit was scheduled,
                                what the auditor established and whether anything has happened since that should influence the next
                                audit.
                            </p>
                            <p style={para(font)}>Keeping that information together makes those decisions considerably easier.</p>
                            <p style={para(font)}>
                                You can{" "}
                                <Link href="/pricing" style={linkStyle}>
                                    start a 14-day free trial of iAudit Global
                                </Link>{" "}
                                and use your existing internal audit programme to explore how it works.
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
                                    Test the programme with your own audits
                                </h3>
                                <p style={{ margin: "0 0 1.25rem", fontSize: "0.98rem", color: "#4B5563", lineHeight: 1.75 }}>
                                    Define objectives, scope and criteria, then keep findings and follow-ups visible through
                                    verification.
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

function DataTable({
    headers,
    rows,
    emphasizeLast = false,
}: {
    headers: string[];
    rows: string[][];
    emphasizeLast?: boolean;
}) {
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
                    {rows.map((row, idx) => {
                        const isLast = emphasizeLast && idx === rows.length - 1;
                        return (
                            <tr
                                key={`${row[0]}-${idx}`}
                                style={{
                                    borderTop: "1px solid #e5e7eb",
                                    backgroundColor: isLast ? "#f4fbf7" : idx % 2 === 1 ? "#faf8f5" : "#ffffff",
                                }}
                            >
                                {row.map((cell, cellIdx) => (
                                    <td
                                        key={`${cell}-${cellIdx}`}
                                        style={{
                                            padding: "0.9rem",
                                            fontSize: "0.88rem",
                                            color: cellIdx === 0 || isLast ? "#00472f" : "#374151",
                                            fontWeight: cellIdx === 0 || isLast ? 700 : 400,
                                            lineHeight: 1.55,
                                            verticalAlign: "top",
                                            wordBreak: "break-word",
                                        }}
                                    >
                                        {cell}
                                    </td>
                                ))}
                            </tr>
                        );
                    })}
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
