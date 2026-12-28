import type { Metadata } from "next";
import RiskBasedAuditPlanningBlogContent from "./RiskBasedAuditPlanningBlogContent";

const pageUrl = "https://iaudit.global/blog/risk-based-audit-planning-how-to-prioritise-what-to-audit";
const ogImage = "https://iaudit.global/images/blog/risk-based-audit-planning-how-to-prioritise-what-to-audit.jpg";
const title = "Risk-Based Audit Planning: How to Prioritise What to Audit";
const description =
    "Learn how risk-based audit planning helps prioritise internal audits using process risks, previous findings, operational changes and performance data.";

export const metadata: Metadata = {
    title,
    description,
    keywords: [
        "risk-based audit planning",
        "how to prioritise what to audit",
        "internal audit priorities",
        "ISO 9001 audit planning",
        "risk-based internal audit",
        "audit priority matrix",
        "ISO 9001 clause 9.2.2",
        "prioritise internal audits",
        "ISO 9001 auditing practices group",
    ],
    authors: [{ name: "Mathew Chiweda" }, { name: "iAudit Global" }],
    robots: { index: true, follow: true },
    alternates: { canonical: pageUrl },
    openGraph: {
        type: "article",
        title,
        description,
        url: pageUrl,
        siteName: "iAudit Global",
        images: [{ url: ogImage, width: 1200, height: 675, alt: title }],
        locale: "en_GB",
    },
    twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [ogImage],
        site: "@iAuditGlobal",
        creator: "@iAuditGlobal",
    },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Organization",
            "@id": "https://iaudit.global/#organization",
            name: "iAudit Global",
            url: "https://iaudit.global/",
            logo: { "@type": "ImageObject", url: "https://iaudit.global/iaudit-logo-new.png" },
            description: "iAudit Global is an ISO audit management platform built by certified auditors.",
            sameAs: ["https://www.linkedin.com/company/iaudit-global", "https://twitter.com/iauditglobal"],
        },
        {
            "@type": "WebPage",
            "@id": `${pageUrl}#webpage`,
            url: pageUrl,
            name: title,
            description,
            inLanguage: "en-GB",
            isPartOf: { "@id": "https://iaudit.global/#organization" },
            breadcrumb: {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: "https://iaudit.global" },
                    { "@type": "ListItem", position: 2, name: "Blog", item: "https://iaudit.global/blog" },
                    { "@type": "ListItem", position: 3, name: title, item: pageUrl },
                ],
            },
        },
        {
            "@type": "BlogPosting",
            "@id": `${pageUrl}#blogposting`,
            headline: title,
            alternativeHeadline: "Risk-Based Audit Planning: How to Prioritise What to Audit",
            description,
            url: pageUrl,
            inLanguage: "en-GB",
            author: {
                "@type": "Person",
                name: "Mathew Chiweda",
                url: "https://iaudit.global/author/mathew-chiweda",
            },
            publisher: { "@id": "https://iaudit.global/#organization" },
            datePublished: "2026-12-28",
            dateModified: "2026-12-28",
            mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
            image: ogImage,
            keywords: [
                "risk-based audit planning",
                "internal audit priorities",
                "ISO 9001",
                "clause 9.2.2",
                "audit resources",
            ],
            articleSection: "Internal Auditing",
        },
        {
            "@type": "FAQPage",
            "@id": `${pageUrl}#faq`,
            mainEntity: [
                {
                    "@type": "Question",
                    name: "What factors determine internal audit priorities?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Internal audit priorities are determined by process importance, potential consequences of failure, previous audit findings, operational changes, customer complaints, regulatory obligations and the effectiveness of existing controls.",
                    },
                },
                {
                    "@type": "Question",
                    name: "How do you calculate a risk score for audit planning?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "A common method involves multiplying the likelihood of a process failure by the severity of its consequences. The resulting score helps rank audit priorities. Existing controls and the reliability of available evidence should also influence the final decision.",
                    },
                },
                {
                    "@type": "Question",
                    name: "What is the difference between risk-based audit planning and traditional audit planning?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Traditional audit planning often follows a fixed schedule or rotational approach. Risk-based audit planning adjusts audit priorities according to current risks, process performance, operational changes and emerging concerns.",
                    },
                },
                {
                    "@type": "Question",
                    name: "How do you prioritise audits when resources are limited?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Organisations should account for mandatory audit commitments first, followed by processes with significant consequences, unreliable controls or recurring failures. Lower-priority audits may be rescheduled where justified, with the reasons documented.",
                    },
                },
                {
                    "@type": "Question",
                    name: "How should new processes be prioritised when there is no previous audit history?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "New processes should be assessed using their operational importance, complexity, potential failure consequences, employee competence and the reliability of newly implemented controls. An early audit may be appropriate once sufficient operational evidence becomes available.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Can customer complaints influence internal audit priorities?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Yes. Repeated complaints, serious product defects and increasing customer returns may indicate weaknesses in existing controls. These issues can justify bringing an audit forward or expanding its scope to investigate related processes.",
                    },
                },
                {
                    "@type": "Question",
                    name: "What should be documented when determining audit priorities?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Organisations should record the risks considered, supporting evidence, assigned priority, reasons for the decision and planned audit timing. This helps demonstrate how audit resources have been allocated and provides a reference for future planning.",
                    },
                },
            ],
        },
    ],
};

export default function RiskBasedAuditPlanningPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <RiskBasedAuditPlanningBlogContent />
        </>
    );
}
