"use client";

import React, { FormEvent, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import FAQAccordion from "@/components/FAQAccordion";

const HERO_IMAGE = "/images/blog/how-to-build-an-audit-findings-register.jpg";

const tocItems = [
    { id: "intro", label: "Introduction & TL;DR" },
    { id: "what-belongs", label: "What Belongs in a Findings Register?" },
    { id: "columns", label: "Which Columns Should Excel Include?" },
    { id: "several-actions", label: "Tracking Several Actions on One Finding" },
    { id: "setup", label: "How to Set Up the Register in Excel" },
    { id: "review", label: "Using the Register at the Next Review" },
    { id: "beyond-excel", label: "When to Move Beyond Excel" },
    { id: "faq", label: "Frequently Asked Questions" },
];

const columnRows = [
    {
        need: "Where did the finding come from?",
        fields: "Finding ID, date raised, audit report reference, site and process",
    },
    {
        need: "What did the auditor establish?",
        fields: "Applicable requirement, concise finding statement, finding type and evidence reference",
    },
    {
        need: "Who is responsible?",
        fields: "Accountable process owner, next action and person responsible for that step",
    },
    {
        need: "When is a decision or action due?",
        fields: "Original due date, current agreed due date and next review date",
    },
    {
        need: "What is the current position?",
        fields: "Status, priority where relevant, and a short decision note",
    },
    {
        need: "Why was the finding closed?",
        fields: "Verification result, supporting evidence, reviewer and closure date",
    },
];

const actionRows = [
    {
        findingId: "F-026",
        actionId: "A-041",
        action: "Withdraw the obsolete copy, check both stations and assess any dispatches completed using revision B.",
        owner: "Dispatch supervisor",
    },
    {
        findingId: "F-026",
        actionId: "A-042",
        action: "Amend the distribution process so both shift supervisors receive future revisions.",
        owner: "Document controller",
    },
    {
        findingId: "F-026",
        actionId: "A-043",
        action: "At the next revision, check which version each shift received before its first affected dispatch.",
        owner: "Internal auditor",
    },
];

const setupSteps = [
    {
        num: "1",
        title: "Create a Findings table.",
        text: "Give every field its own column and enter deadlines as dates. Assign a stable ID when a finding is raised. A worksheet row number makes a poor reference because records can move.",
    },
    {
        num: "2",
        title: "Add an Actions table when you need it.",
        text: "Give each task its own action ID and link it to the finding ID. Keep the accountable process owner on the finding and the person doing each task on the action.",
    },
    {
        num: "3",
        title: "Use a short status dropdown.",
        text: "Awaiting response, Action agreed, Awaiting verification, Further action required and Closed are enough for many teams. Consistent wording makes filters reliable.",
    },
    {
        num: "4",
        title: "Give overdue items a separate flag.",
        text: "Awaiting verification, 12 days overdue tells me what has slipped. Give missing dates their own flag too. An empty date means someone needs to agree a commitment.",
    },
    {
        num: "5",
        title: "Keep one shared working copy and test the links.",
        text: "Ask a colleague to open the evidence using their usual account. A link that works only from the register owner’s computer will fail precisely when someone else needs to run the review.",
    },
];

const reviewFilters = [
    {
        title: "Open findings with no next person or review date.",
        text: "These can disappear without ever showing as overdue.",
    },
    {
        title: "Overdue actions by age and priority.",
        text: "These show where an owner needs support, a decision or an escalation.",
    },
    {
        title: "Completed actions awaiting verification.",
        text: "These tell me when the next move belongs to the reviewer.",
    },
];

const faqItems = [
    {
        question: "1. What is an audit findings register?",
        answer: (
            <span>
                An audit findings register is a shared record of findings that need a response or follow-up. I use the
                same finding ID in the register and the{" "}
                <Link
                    href="/blog/how-to-write-an-iso-internal-audit-report-that-matters"
                    style={{ color: "#006644", fontWeight: 600, textDecoration: "underline" }}
                >
                    ISO internal audit report
                </Link>{" "}
                so anyone reviewing an open item can trace it back to the requirement and the original evidence.
            </span>
        ),
    },
    {
        question: "2. What columns should an Excel audit findings register include?",
        answer: (
            <span>
                I start with the finding ID, audit reference, finding summary, owner, next action, due date, review date
                and status. I also include an evidence link and space for the reviewer’s closure decision. Keeping the next
                action, responsible person and review date together makes the register easier to use during a meeting.
            </span>
        ),
    },
    {
        question: "3. How do you track multiple corrective actions against one finding?",
        answer: (
            <span>
                Record the finding once in a Findings table. Give each task its own row in an Actions table and link it to
                the original finding ID. Each action can then have a different owner and deadline, while the management
                report still counts one finding.
            </span>
        ),
    },
    {
        question: "4. Which statuses work best in an audit findings register?",
        answer: (
            <span>
                I use Awaiting response, Action agreed, Awaiting verification, Further action required and Closed. I keep
                Overdue as a separate flag. An entry marked “Awaiting verification, 12 days overdue” tells me the reviewer
                needs a reminder and the action owner has already done their part.
            </span>
        ),
    },
    {
        question: "5. What is the difference between an action due date and a review date?",
        answer: (
            <span>
                The due date is the owner’s deadline for completing an action. The review date tells me when to check the
                result. For example, a document controller might update a distribution list today, while the auditor needs
                to wait until the next checklist revision to see which version reaches the night shift.
            </span>
        ),
    },
    {
        question: "6. What should I check before closing an audit finding?",
        answer: (
            <span>
                I check that the agreed actions were completed and that the evidence shows the original problem was
                addressed. I record what I examined, who reviewed it and why closure was justified. If the process has yet
                to run, I keep the finding open and schedule a{" "}
                <Link
                    href="/blog/corrective-actions-after-an-internal-audit-findings-to-closure"
                    style={{ color: "#006644", fontWeight: 600, textDecoration: "underline" }}
                >
                    corrective action effectiveness check
                </Link>
                .
            </span>
        ),
    },
    {
        question: "7. When should a team move from Excel to audit management software?",
        answer: (
            <span>
                I’d consider dedicated software when the coordinator regularly has to reconcile site trackers, repair
                evidence links or rebuild action histories before a review. A useful test is to ask a colleague to run the
                next meeting from the register. Can they identify overdue actions, locate the evidence and see who needs to
                act?
            </span>
        ),
    },
];

const linkStyle: React.CSSProperties = { color: "#006644", fontWeight: 600, textDecoration: "underline" };

function TemplateDownloadBox({ isMobile, font }: { isMobile: boolean; font: string }) {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [submitted, setSubmitted] = useState(false);

    async function handleSubmit(event: FormEvent) {
        event.preventDefault();
        setLoading(true);
        setError("");

        const trimmedEmail = email.trim().toLowerCase();
        const fullName = trimmedEmail.split("@")[0]?.replace(/[._-]+/g, " ").trim() || "Template Download";

        try {
            const response = await fetch("/api/checklist-leads", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    fullName,
                    email: trimmedEmail,
                    checklistName: "ISO Internal Audit Report Template",
                    industrySlug: "blog-audit-findings-register",
                    industryTitle: "How to Build an Audit Findings Register in Excel",
                }),
            });

            const data = (await response.json()) as { error?: string };
            if (!response.ok) {
                setError(data.error ?? "Something went wrong. Please try again.");
                return;
            }

            setSubmitted(true);
        } catch {
            setError("Unable to submit right now. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div
            style={{
                background: "linear-gradient(145deg, #f4fbf7 0%, #ffffff 55%, #f8fafc 100%)",
                borderRadius: "1.1rem",
                border: "1px solid rgba(0,102,68,0.18)",
                padding: isMobile ? "1.5rem 1.25rem" : "2rem 2rem",
                margin: "1.75rem 0 1.25rem",
                boxShadow: "0 8px 28px rgba(0,102,68,0.08)",
            }}
        >
            <h3
                style={{
                    fontSize: isMobile ? "1.25rem" : "1.45rem",
                    fontWeight: 600,
                    color: "#111827",
                    lineHeight: 1.3,
                    margin: "0 0 0.75rem",
                    fontFamily: font,
                }}
            >
                Download Free ISO Internal Audit Report Template
            </h3>
            <p style={{ ...para(font), margin: "0 0 1.25rem" }}>
                Enter your email and we’ll send the free ISO internal audit report template straight to your inbox.
            </p>

            {submitted ? (
                <div
                    style={{
                        background: "rgba(0,102,68,0.06)",
                        borderRadius: "0.875rem",
                        border: "1px solid rgba(0,102,68,0.14)",
                        padding: "1.1rem 1.25rem",
                    }}
                >
                    <p style={{ margin: "0 0 0.5rem", fontSize: "1.05rem", fontWeight: 600, color: "#006644", fontFamily: font }}>
                        Thank you for your request!
                    </p>
                    <p style={{ margin: 0, fontSize: "0.95rem", color: "#374151", lineHeight: 1.7, fontFamily: font }}>
                        Our team will review your request and send the ISO Internal Audit Report Template directly to your
                        email address. Please allow up to 24 hours for delivery. If you don&apos;t receive it, please check
                        your spam folder or contact us at{" "}
                        <a href="mailto:support@iaudit.global" style={{ color: "#006644", textDecoration: "underline" }}>
                            support@iaudit.global
                        </a>
                        .
                    </p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} style={{ display: "grid", gap: "0.875rem", maxWidth: "480px" }}>
                    <label style={{ display: "grid", gap: "0.35rem" }}>
                        <span style={{ fontSize: "0.82rem", fontWeight: 600, color: "#374151", fontFamily: font }}>
                            Email address
                        </span>
                        <input
                            type="email"
                            required
                            autoComplete="email"
                            placeholder="Email address"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            style={{
                                width: "100%",
                                padding: "0.8rem 0.95rem",
                                borderRadius: "0.625rem",
                                border: "1px solid #d1d5db",
                                fontSize: "0.95rem",
                                fontFamily: font,
                                boxSizing: "border-box",
                            }}
                        />
                    </label>
                    {error ? <p style={{ margin: 0, color: "#b91c1c", fontSize: "0.88rem", fontFamily: font }}>{error}</p> : null}
                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "0.5rem",
                            background: "linear-gradient(135deg, #058c42 0%, #006644 100%)",
                            color: "#fff",
                            padding: "0.85rem 1.4rem",
                            borderRadius: "999px",
                            fontWeight: 600,
                            fontSize: "0.92rem",
                            border: "none",
                            cursor: loading ? "wait" : "pointer",
                            fontFamily: font,
                            width: isMobile ? "100%" : "auto",
                        }}
                    >
                        {loading ? "Submitting..." : "Download the templates"}
                    </button>
                </form>
            )}
        </div>
    );
}

export default function HowToBuildAnAuditFindingsRegisterBlogContent() {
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
                        alt="How to Build an Audit Findings Register in Excel"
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
                            <span
                                style={{
                                    color: "rgba(255,255,255,0.9)",
                                    fontSize: "0.84rem",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "6px",
                                    fontFamily: font,
                                }}
                            >
                                December 21, 2026
                            </span>
                            <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.75rem" }}>●</span>
                            <span style={{ color: "rgba(255,255,255,0.9)", fontSize: "0.84rem", fontFamily: font }}>
                                8 Min Read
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
                            How to Build an Audit Findings Register That Actually Gets Used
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
                                    I give each audit finding a permanent reference and record the next action, owner and review date.
                                    When one finding needs several actions, I link each action to that reference in Excel. This keeps the
                                    finding count accurate and shows which actions are overdue or awaiting evidence before final closure.
                                </p>
                            </div>

                            <p style={para(font)}>
                                If I handed your audit findings register to a colleague today, could they tell me which findings need
                                attention this week? A row marked in progress might mean the dispatch manager owes a response. It might
                                also mean the manager finished the work last Tuesday and the auditor now owes an effectiveness check. The
                                same status can send a reminder to the wrong person.
                            </p>
                            <p style={para(font)}>
                                When I build an audit findings register in Excel, I start with three questions. What needs to happen
                                next? Who needs to do it? When will we check back? Then I make sure the person answering those questions
                                can get from the tracker to the original finding and its evidence.
                            </p>
                        </div>

                        <div id="what-belongs" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>What belongs in an audit findings register?</h2>
                            <p style={para(font)}>
                                An audit findings register is a shared record that connects a finding from an audit report to its owner,
                                agreed actions and eventual outcome.
                            </p>
                            <p style={para(font)}>
                                I give each finding a permanent reference when{" "}
                                <Link href="/blog/how-to-write-an-iso-internal-audit-report-that-matters" style={linkStyle}>
                                    writing the ISO internal audit report
                                </Link>
                                . If a dispatch finding is recorded as F-026 in the report, I use F-026 in the register, on the
                                associated actions and in the closure record. That reference still works when someone sorts the
                                spreadsheet by site or due date.
                            </p>
                            <p style={para(font)}>
                                I also decide which findings need follow-up. An audit may record conformity, identify a nonconformity or
                                lead to a suggestion for improvement. A positive finding can stay in the report. An accepted improvement
                                action needs an owner. A nonconformity needs a traceable response. Making the{" "}
                                <Link href="/blog/audit-findings-vs-nonconformities" style={linkStyle}>
                                    distinction between audit findings and nonconformities
                                </Link>{" "}
                                clear keeps routine positive findings out of the overdue list.
                            </p>
                        </div>

                        <div id="columns" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>Which columns should an Excel findings register include?</h2>
                            <p style={para(font)}>I arrange the columns around the decisions people will make during a review.</p>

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
                                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", minWidth: "560px" }}>
                                    <thead>
                                        <tr style={{ backgroundColor: "#0d1117", color: "#ffffff" }}>
                                            <th style={{ padding: "0.9rem 1.1rem", fontSize: "0.85rem", fontWeight: 600, width: "42%" }}>
                                                What the reviewer needs to know
                                            </th>
                                            <th style={{ padding: "0.9rem 1.1rem", fontSize: "0.85rem", fontWeight: 600 }}>Fields I use</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {columnRows.map((row, idx) => (
                                            <tr
                                                key={row.need}
                                                style={{
                                                    borderTop: "1px solid #e5e7eb",
                                                    backgroundColor: idx % 2 === 1 ? "#faf8f5" : "#ffffff",
                                                }}
                                            >
                                                <td style={{ padding: "1rem 1.1rem", fontSize: "0.92rem", color: "#1f2937", lineHeight: 1.65, fontWeight: 600 }}>
                                                    {row.need}
                                                </td>
                                                <td style={{ padding: "1rem 1.1rem", fontSize: "0.92rem", color: "#374151", lineHeight: 1.65 }}>
                                                    {row.fields}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <p style={para(font)}>
                                During a review, I want the finding ID, short description, next action, next person and next review date
                                visible together. The detailed evidence can sit further across the sheet or in a linked audit record.
                                Nobody should have to scroll through a paragraph of meeting notes to find out whom to contact.
                            </p>
                            <p style={para(font)}>
                                Keeping the dates separate matters. If an action originally due on 10 June moves to 24 June, I retain
                                both dates and record why the extension was agreed. If the work finishes on 24 June but effectiveness can
                                only be checked in July, that July date belongs in the review field. The published{" "}
                                <a
                                    href="https://www.psasb.go.ke/Documents/Internal%20Audit%20Standards/Manuals%20and%20Templates/Public%20Sector%20Entities/Templates/Template-37-Audit-Findings-Database.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={linkStyle}
                                >
                                    audit findings database template from Kenya’s Public Sector Accounting Standards Board
                                </a>{" "}
                                shows how one organisation records responsibility, implementation dates, status and closure.
                            </p>
                        </div>

                        <div id="several-actions" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>How do you track several actions against one finding?</h2>
                            <p style={para(font)}>
                                If most findings have one action, one owner and one deadline, a single Excel table may be enough. I add
                                a separate Actions table when different people regularly own different parts of the response.
                            </p>
                            <p style={para(font)}>
                                Take finding F-026. During an internal audit, the auditor finds revision B of a dispatch checklist at
                                the night-shift workstation after revision C has been issued. The company’s document distribution
                                procedure requires the current checklist at both dispatch stations. The dispatch manager owns the
                                finding, but three people have work to do.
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
                                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", minWidth: "680px" }}>
                                    <thead>
                                        <tr style={{ backgroundColor: "#0d1117", color: "#ffffff" }}>
                                            {["Finding ID", "Action ID", "Agreed action", "Action owner"].map((heading) => (
                                                <th key={heading} style={{ padding: "0.9rem 1.1rem", fontSize: "0.85rem", fontWeight: 600 }}>
                                                    {heading}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {actionRows.map((row, idx) => (
                                            <tr
                                                key={row.actionId}
                                                style={{
                                                    borderTop: "1px solid #e5e7eb",
                                                    backgroundColor: idx % 2 === 1 ? "#faf8f5" : "#ffffff",
                                                }}
                                            >
                                                <td style={{ padding: "1rem 1.1rem", fontSize: "0.92rem", color: "#00472f", fontWeight: 700 }}>
                                                    {row.findingId}
                                                </td>
                                                <td style={{ padding: "1rem 1.1rem", fontSize: "0.92rem", color: "#1f2937", fontWeight: 600 }}>
                                                    {row.actionId}
                                                </td>
                                                <td style={{ padding: "1rem 1.1rem", fontSize: "0.92rem", color: "#374151", lineHeight: 1.65 }}>
                                                    {row.action}
                                                </td>
                                                <td style={{ padding: "1rem 1.1rem", fontSize: "0.92rem", color: "#374151" }}>{row.owner}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <p style={para(font)}>
                                I keep F-026 once in the Findings table and use its ID on all three rows in the Actions table. Each
                                action can then have its own owner, due date, status and evidence link.
                            </p>
                            <p style={para(font)}>
                                That gives management an accurate count: one finding and three actions. It also means the auditor can
                                filter for A-043 without sending the dispatch supervisor another reminder about work they have already
                                completed.
                            </p>

                            <TemplateDownloadBox isMobile={isMobile} font={font} />
                        </div>

                        <div id="setup" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>How do you set up the register in Excel?</h2>
                            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", margin: "1.25rem 0 1.5rem" }}>
                                {setupSteps.map((step) => (
                                    <div
                                        key={step.num}
                                        style={{
                                            backgroundColor: "#ffffff",
                                            border: "1px solid #e5e7eb",
                                            borderRadius: "12px",
                                            padding: "1.25rem 1.35rem",
                                            display: "flex",
                                            gap: "1rem",
                                            alignItems: "flex-start",
                                        }}
                                    >
                                        <span
                                            style={{
                                                width: "28px",
                                                height: "28px",
                                                borderRadius: "50%",
                                                backgroundColor: "#e8f5ef",
                                                color: "#006644",
                                                fontWeight: 700,
                                                fontSize: "0.85rem",
                                                display: "inline-flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                flexShrink: 0,
                                            }}
                                        >
                                            {step.num}
                                        </span>
                                        <div>
                                            <h3 style={{ margin: "0 0 0.35rem", fontSize: "1.05rem", fontWeight: 700, color: "#111827" }}>
                                                {step.title}
                                            </h3>
                                            <p style={{ margin: 0, fontSize: "0.95rem", color: "#374151", lineHeight: 1.7 }}>
                                                {step.num === "3" ? (
                                                    <>
                                                        {step.text} You can set these values using{" "}
                                                        <a
                                                            href="https://support.microsoft.com/en-us/excel/get-started/create-a-drop-down-list"
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            style={linkStyle}
                                                        >
                                                            Excel data validation dropdowns
                                                        </a>
                                                        .
                                                    </>
                                                ) : (
                                                    step.text
                                                )}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div id="review" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>How do you use the register at the next audit review?</h2>
                            <p style={para(font)}>
                                Suppose the dispatch supervisor has withdrawn revision B and the document controller has updated the
                                distribution process. The next checklist revision has yet to happen. F-026 should now show one open
                                finding, two completed actions and one outstanding verification check.
                            </p>
                            <p style={para(font)}>
                                The next person is the internal auditor. Their review date is there to check whether a new revision has
                                been issued. If it has, they can inspect the release records and the versions available to both shifts.
                                If it hasn’t, they can record what is outstanding and set the next review date. That is how I keep{" "}
                                <Link href="/blog/corrective-actions-after-an-internal-audit-findings-to-closure" style={linkStyle}>
                                    corrective action effectiveness checks
                                </Link>{" "}
                                visible after implementation.
                            </p>
                            <p style={para(font)}>For a routine review, I start with three filters:</p>
                            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", margin: "0 0 1.25rem" }}>
                                {reviewFilters.map((item) => (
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
                                Those filters give a colleague enough information to{" "}
                                <Link href="/blog/how-to-track-internal-audit-findings" style={linkStyle}>
                                    track internal audit findings through follow-up
                                </Link>{" "}
                                without reconstructing decisions from my inbox. That is the test I would use before adding another
                                column or building a dashboard.
                            </p>
                        </div>

                        <div id="beyond-excel" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>When is it time to move beyond an Excel register?</h2>
                            <p style={para(font)}>
                                If your team can find the evidence, manage handovers and produce an accurate review list from one
                                workbook, Excel is doing its job. I’d consider dedicated software when the coordinator routinely has to
                                reconcile site trackers, repair evidence links or rebuild action histories before management can use the
                                report.
                            </p>
                            <p style={para(font)}>
                                Take one open finding from your own register and test it in{" "}
                                <Link href="/about" style={linkStyle}>
                                    iAudit Global
                                </Link>
                                . Use the nonconformity register to record the issue, capture the audit evidence behind the response and
                                share the result through Excel, PDF or Word reports. For teams overseeing several locations,{" "}
                                <Link href="/blog/how-to-manage-iso-audits-across-multiple-sites" style={linkStyle}>
                                    multi-site dashboards
                                </Link>{" "}
                                help managers review findings across sites.
                            </p>
                            <p style={para(font)}>
                                <Link href="/pricing" style={linkStyle}>
                                    Compare iAudit Global plans and start your 14-day free trial
                                </Link>
                                . No credit card is required. If you’d like to see how your existing register would translate into
                                iAudit,{" "}
                                <Link href="/contact" style={linkStyle}>
                                    arrange a walkthrough with our ISO auditors and product specialists
                                </Link>{" "}
                                and bring a finding your team is currently managing.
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
                                    Test one open finding in a shared register
                                </h3>
                                <p style={{ margin: "0 0 1.25rem", fontSize: "0.98rem", color: "#4B5563", lineHeight: 1.75 }}>
                                    Record the issue, attach the evidence and keep the next owner and review date visible through to
                                    closure.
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
