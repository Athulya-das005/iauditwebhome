"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import FAQAccordion from "@/components/FAQAccordion";

const HERO_IMAGE = "/images/blog/how-often-should-high-risk-processes-be-audited.jpg";
const APG_URL =
    "https://committee.iso.org/files/live/sites/tc176/files/PDF%20APG%20New%20Disclaimer%2012-2023/ISO-TC%20176-TF_APG-InternalAudit.pdf";

const tocItems = [
    { id: "intro", label: "Introduction & TL;DR" },
    { id: "frequency", label: "How Often to Audit High-Risk Processes" },
    { id: "iso-requirements", label: "What ISO 9001 Says" },
    { id: "factors", label: "How I Determine Frequency" },
    { id: "increase", label: "When to Increase Frequency" },
    { id: "reduce", label: "Can You Reduce Frequency?" },
    { id: "iaudit", label: "Manage Frequency in iAudit Global" },
    { id: "faq", label: "Frequently Asked Questions" },
];

const frequencyRows = [
    {
        condition: "High-risk process with recurring nonconformities",
        frequency: "Monthly or targeted follow-up audits",
    },
    {
        condition: "High-risk process with recently introduced controls",
        frequency: "Once sufficient operational evidence is available",
    },
    {
        condition: "High-risk process with established controls",
        frequency: "Every three to six months",
    },
    {
        condition: "High-risk process with consistently effective controls",
        frequency: "Every six to twelve months, where justified",
    },
    {
        condition: "Process experiencing a significant failure",
        frequency: "Immediate investigation and a targeted audit where appropriate",
    },
];

const increaseTriggers = [
    "Recurring nonconformities.",
    "Increasing customer complaints.",
    "Deteriorating process performance.",
    "Significant changes in personnel or responsibilities.",
    "Corrective actions that have failed to prevent recurrence.",
];

const faqItems = [
    {
        question: "1. Does ISO 9001 require annual internal audits?",
        answer: (
            <span>
                ISO 9001 requires internal audits at planned intervals. It does not specify that every process must be
                audited annually. Organisations must establish appropriate intervals based on process importance, previous
                audit results and relevant changes.
            </span>
        ),
    },
    {
        question: "2. Should high-risk processes be audited every month?",
        answer: (
            <span>
                Monthly audits may be appropriate where a process has recurring failures, ineffective controls or
                significant unresolved findings. I would review whether monthly audits remain necessary once the process
                demonstrates consistent improvement.
            </span>
        ),
    },
    {
        question: "3. Can a high-risk process be audited once a year?",
        answer: (
            <span>
                Yes, where the organisation can demonstrate effective controls, reliable monitoring and consistent
                performance. I would also check applicable regulatory, contractual and customer requirements before
                agreeing to an annual audit interval.
            </span>
        ),
    },
    {
        question: "4. Should an internal audit be conducted after every major process change?",
        answer: (
            <span>
                Significant changes should prompt a review of the audit programme. Depending on the risks involved, I may
                schedule a targeted audit once the revised process has operated long enough to provide meaningful evidence.
            </span>
        ),
    },
    {
        question: "5. Does continuous monitoring reduce the need for internal audits?",
        answer: (
            <span>
                Continuous monitoring can provide valuable evidence when determining internal audit frequency. However,
                internal audits are still required to evaluate whether the monitoring arrangements themselves are reliable
                and whether the management system remains effective.
            </span>
        ),
    },
];

const linkStyle: React.CSSProperties = { color: "#006644", fontWeight: 600, textDecoration: "underline" };

export default function HighRiskProcessAuditFrequencyBlogContent() {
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
                        alt="How Often Should High-Risk Processes Be Audited?"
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
                            How Often Should High-Risk Processes Be Audited?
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
                                    For a high-risk process with established controls, I would generally consider an internal audit
                                    every three to six months as a starting point. Processes experiencing recurring failures,
                                    significant operational changes or ineffective corrective actions may require more frequent
                                    audits. ISO 9001 does not prescribe a fixed audit frequency. Each organisation must determine and
                                    justify its audit intervals.
                                </p>
                            </div>

                            <p style={para(font)}>
                                Suppose a manufacturing company produces 500 components every working day. The final inspection
                                process is classified as high risk because a defective component reaching the customer could result
                                in a product recall.
                            </p>
                            <p style={para(font)}>
                                The process was audited in January, and no nonconformities were identified. The next audit is
                                scheduled for January the following year.
                            </p>
                            <p style={para(font)}>Would I be comfortable waiting another 12 months to examine that process?</p>
                            <p style={para(font)}>
                                My answer would depend on how quickly the organisation could identify an inspection failure and how
                                many customers could be affected before someone detected the problem.
                            </p>
                            <p style={para(font)}>
                                That is where I would start when determining audit frequency for high-risk processes.
                            </p>
                        </div>

                        <div id="frequency" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>How Often Should High-Risk Processes Be Audited?</h2>
                            <p style={para(font)}>
                                When deciding how frequently to audit a high-risk process, I consider the consequences of failure
                                alongside the organisation&apos;s ability to prevent and detect it.
                            </p>
                            <p style={para(font)}>The following table illustrates how I might approach different circumstances.</p>
                            <DataTable
                                headers={["Process condition", "Suggested audit frequency"]}
                                rows={frequencyRows.map((row) => [row.condition, row.frequency])}
                            />
                            <p style={para(font)}>
                                These intervals are practical examples. The appropriate frequency will depend on the
                                organisation&apos;s circumstances, applicable regulations, contractual obligations and customer
                                requirements.
                            </p>
                        </div>

                        <div
                            id="iso-requirements"
                            style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}
                        >
                            <h2 style={h2(font)}>What Does ISO 9001 Say About Internal Audit Frequency?</h2>
                            <p style={para(font)}>
                                Clause 9.2 of ISO 9001 requires organisations to conduct internal audits at planned intervals.
                            </p>
                            <p style={para(font)}>
                                When establishing an internal audit programme, Clause 9.2.2 requires organisations to consider three
                                important factors.
                            </p>
                            <BulletList
                                font={font}
                                items={[
                                    "The importance of the processes concerned.",
                                    "Changes affecting the organisation.",
                                    "The results of previous audits.",
                                ]}
                            />
                            <p style={para(font)}>
                                The{" "}
                                <a href={APG_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                                    ISO 9001 Auditing Practices Group guidance on internal audits
                                </a>{" "}
                                explains how organisations can use a risk-based approach to determine the frequency, duration and
                                scope of their internal audits.
                            </p>
                            <p style={para(font)}>
                                If I were reviewing an organisation&apos;s audit programme, I would want to understand why a
                                particular process is audited quarterly while another is audited annually.
                            </p>
                            <p style={para(font)}>The organisation should be able to explain the reasoning behind both decisions.</p>
                        </div>

                        <div id="factors" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>How I Determine Audit Frequency for High-Risk Processes</h2>
                            <p style={para(font)}>
                                There are five factors I would consider before deciding when a process should next be audited.
                            </p>

                            <h3 style={h3(font)}>1. What happens if the process fails?</h3>
                            <p style={para(font)}>
                                A failure in a document approval process may cause an administrative delay. A failure in product
                                release could result in defective products reaching multiple customers.
                            </p>
                            <p style={para(font)}>
                                I would review the potential consequences recorded in the organisation&apos;s{" "}
                                <Link href="/blog/how-to-maintain-an-iso-9001-risk-register" style={linkStyle}>
                                    ISO 9001 risk register
                                </Link>{" "}
                                and establish whether the existing audit frequency reflects those consequences.
                            </p>

                            <h3 style={h3(font)}>2. What did the previous audit actually examine?</h3>
                            <p style={para(font)}>
                                A previous audit may have identified no nonconformities. However, I would still review the scope,
                                sample and evidence examined.
                            </p>
                            <p style={para(font)}>
                                If the auditor only observed the day shift, I would want to know when the same process was last
                                examined during the night shift.
                            </p>

                            <h3 style={h3(font)}>3. How effective are the existing controls?</h3>
                            <p style={para(font)}>Consider two factories carrying out the same final inspection process.</p>
                            <p style={para(font)}>
                                One uses automated inspection equipment with independent verification and immediate rejection of
                                defective components. The other relies entirely on manual inspection.
                            </p>
                            <p style={para(font)}>
                                I may decide to audit these processes at different intervals, depending on the evidence available
                                about the reliability of their controls.
                            </p>

                            <h3 style={h3(font)}>4. What has changed since the last audit?</h3>
                            <p style={para(font)}>
                                New machinery, software, suppliers, personnel or working methods can introduce risks that were absent
                                during the previous audit.
                            </p>
                            <p style={para(font)}>I would consider whether those changes justify bringing the next audit forward.</p>

                            <h3 style={h3(font)}>5. How quickly would the organisation detect a failure?</h3>
                            <p style={para(font)}>
                                If a problem could continue for several months before appearing in a customer complaint, I would have
                                less confidence in an extended audit interval.
                            </p>
                            <p style={para(font)}>
                                Reliable monitoring and early detection give me additional evidence when deciding how frequently to
                                audit a process.
                            </p>
                        </div>

                        <div id="increase" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>When Should You Increase Internal Audit Frequency?</h2>
                            <p style={para(font)}>
                                Returning to our manufacturing example, suppose the company introduces new inspection equipment in
                                March.
                            </p>
                            <p style={para(font)}>
                                During April, two customers report receiving components outside the agreed dimensional tolerances.
                            </p>
                            <p style={para(font)}>The next internal audit is scheduled for September.</p>
                            <p style={para(font)}>
                                I would investigate the complaints immediately and consider bringing the inspection audit forward. I
                                would examine the equipment settings, calibration records, operator competence and product release
                                decisions.
                            </p>
                            <p style={para(font)}>Other circumstances that may justify increasing audit frequency include:</p>
                            <BulletList font={font} items={increaseTriggers} />
                            <p style={para(font)}>
                                This is why{" "}
                                <Link href="/blog/how-to-track-internal-audit-findings" style={linkStyle}>
                                    tracking internal audit findings
                                </Link>{" "}
                                is important when reviewing future audit dates. A recurring issue can change the priority of an
                                entire process.
                            </p>
                        </div>

                        <div id="reduce" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>Can You Reduce the Audit Frequency of a High-Risk Process?</h2>
                            <p style={para(font)}>
                                Yes, provided there is sufficient evidence to justify the decision and applicable requirements allow
                                it.
                            </p>
                            <p style={para(font)}>
                                Suppose the manufacturing company has completed four consecutive quarterly audits. The inspection
                                equipment has performed consistently, previous corrective actions have been verified, both shifts have
                                been examined and customer complaints have reduced.
                            </p>
                            <p style={para(font)}>I may consider extending the audit interval from three months to six months.</p>
                            <p style={para(font)}>
                                The consequences of releasing a defective component remain significant. What has changed is my
                                confidence in the organisation&apos;s ability to control that risk.
                            </p>
                            <p style={para(font)}>
                                I would document the reason for extending the interval and establish what circumstances would trigger
                                an earlier audit when{" "}
                                <Link href="/blog/how-to-schedule-an-effective-internal-audit-programme" style={linkStyle}>
                                    reviewing the internal audit schedule
                                </Link>
                                .
                            </p>
                        </div>

                        <div id="iaudit" style={{ scrollMarginTop: "calc(var(--blog-sticky-offset) + 16px)", marginTop: "2.75rem" }}>
                            <h2 style={h2(font)}>Managing Audit Frequency With iAudit Global</h2>
                            <p style={para(font)}>
                                When managing multiple processes across different sites, keeping track of previous findings, changing
                                risks and upcoming audits can become difficult.
                            </p>
                            <p style={para(font)}>
                                With our{" "}
                                <Link href="/blog/iso-audit-programme-software" style={linkStyle}>
                                    ISO audit programme software
                                </Link>
                                , organisations can manage audit schedules, review historical findings, monitor corrective actions
                                and identify areas requiring further attention.
                            </p>
                            <p style={para(font)}>
                                Having that information available in one place makes it easier to decide when a process should next
                                be audited.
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
                                    Review audit dates against current risk
                                </h3>
                                <p style={{ margin: "0 0 1.25rem", fontSize: "0.98rem", color: "#4B5563", lineHeight: 1.75 }}>
                                    Keep previous findings, corrective actions and upcoming audits together so frequency decisions
                                    stay evidence-based.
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
