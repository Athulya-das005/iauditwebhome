import type { Metadata } from "next";
import AuditFindingsFuturePrioritiesBlogContent from "./AuditFindingsFuturePrioritiesBlogContent";

const pageUrl = "https://iaudit.global/blog/how-to-use-audit-findings-to-change-future-audit-priorities";
const ogImage = "https://iaudit.global/images/blog/how-to-use-audit-findings-to-change-future-audit-priorities.jpg";
const title = "How to Use Audit Findings to Change Future Audit Priorities";
const description =
    "Learn how to use audit findings to prioritise future internal audits, identify recurring issues, adjust audit frequency and improve audit coverage.";

export const metadata: Metadata = {
    title,
    description,
    keywords: [
        "audit findings",
        "future audit priorities",
        "internal audit planning",
        "ISO 9001 clause 9.2.2",
        "recurring nonconformities",
        "corrective action effectiveness",
        "audit frequency",
        "internal audit programme",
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
            alternativeHeadline: "How to Use Audit Findings to Change Future Audit Priorities",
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
                "audit findings",
                "future audit priorities",
                "ISO 9001",
                "clause 9.2.2",
                "corrective actions",
            ],
            articleSection: "Internal Auditing",
        },
        {
            "@type": "FAQPage",
            "@id": `${pageUrl}#faq`,
            mainEntity: [
                {
                    "@type": "Question",
                    name: "How do previous audit findings affect future audit planning?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Previous audit findings help identify processes requiring additional attention. They can influence audit frequency, scope, objectives, sampling methods and the allocation of audit resources.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Does ISO 9001 require previous audit results to be considered?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Yes. Clause 9.2.2 requires organisations to consider previous audit results alongside process importance and organisational changes when establishing their internal audit programme.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Should every nonconformity trigger a follow-up audit?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "No. Some nonconformities can be verified through document reviews or supporting evidence. Significant, recurring or complex issues may require a dedicated follow-up audit.",
                    },
                },
                {
                    "@type": "Question",
                    name: "How should recurring audit findings affect audit frequency?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Recurring findings may indicate ineffective corrective actions or weaknesses in existing controls. They can justify more frequent audits until improvements have been demonstrated and sustained.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Can a closed audit finding still influence future audit priorities?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Yes. Closed findings provide historical evidence of process weaknesses and can help identify similar risks across other departments, locations or activities.",
                    },
                },
                {
                    "@type": "Question",
                    name: "When should an audit finding lead to an expanded audit scope?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "An expanded audit scope may be appropriate when a finding involves shared procedures, equipment, software, suppliers or controls that could affect other areas of the organisation.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Can positive audit results justify reducing audit frequency?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Consistently satisfactory audit results, effective controls and stable process performance may justify longer audit intervals, provided applicable requirements and potential risks are considered.",
                    },
                },
            ],
        },
    ],
};

export default function AuditFindingsFuturePrioritiesPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <AuditFindingsFuturePrioritiesBlogContent />
        </>
    );
}
