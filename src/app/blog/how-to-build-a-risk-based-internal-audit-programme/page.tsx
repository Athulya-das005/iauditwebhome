import type { Metadata } from "next";
import RiskBasedInternalAuditProgrammeBlogContent from "./RiskBasedInternalAuditProgrammeBlogContent";

const pageUrl = "https://iaudit.global/blog/how-to-build-a-risk-based-internal-audit-programme";
const ogImage = "https://iaudit.global/images/blog/how-to-build-a-risk-based-internal-audit-programme.jpg";
const title = "How to Build a Risk-Based Internal Audit Programme";
const description =
    "Learn how to build a risk-based internal audit programme for ISO 9001 with six practical steps, a worked example and guidance on allocating audit resources.";

export const metadata: Metadata = {
    title,
    description,
    keywords: [
        "risk-based internal audit programme",
        "how to build a risk-based internal audit programme",
        "ISO 9001 internal audit programme",
        "ISO 9001 clause 9.2",
        "audit programme vs audit plan",
        "allocate audit resources",
        "ISO 19011 audit programme",
        "ISO 9001:2026 internal audit",
        "risk-based auditing",
        "internal audit planning",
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
            alternativeHeadline: "How to Build a Risk-Based Internal Audit Programme",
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
                "risk-based internal audit programme",
                "ISO 9001",
                "clause 9.2",
                "audit resources",
                "audit programme example",
            ],
            articleSection: "Internal Auditing",
        },
        {
            "@type": "FAQPage",
            "@id": `${pageUrl}#faq`,
            mainEntity: [
                {
                    "@type": "Question",
                    name: "Can I build a risk-based internal audit programme without a formal risk register?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Yes. I can use process maps, previous audit findings, customer complaints, performance data and operational changes to identify audit priorities. A risk register can make this information easier to manage, but I would also check whether the organisation's own procedures require one.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Do I need a risk scoring matrix for internal audit planning?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "ISO 9001 does not prescribe a particular risk scoring method. A scoring matrix can help organisations compare processes consistently. For smaller organisations, a documented assessment explaining the importance of each process and the reasons behind its audit priority may be sufficient.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Does ISO 9001 require every process to be audited annually?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "ISO 9001 requires internal audits at planned intervals. It does not prescribe an annual audit for every process. Organisations should determine appropriate intervals based on process importance, changes, previous audit results and any additional applicable requirements while ensuring adequate coverage of the QMS.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Should I audit a process if the previous audit found no nonconformities?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Yes, where the process remains significant or circumstances have changed. I would also review what the previous audit actually examined. A satisfactory result provides assurance within the scope and sample of that particular audit.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Can a small business use a risk-based internal audit programme?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Yes. A small business can manage its programme using a straightforward spreadsheet containing processes, risks, audit objectives, responsibilities, dates and follow-up requirements. It should also make suitable arrangements to maintain auditor competence, objectivity and impartiality.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Can risk-based internal audits be conducted remotely?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Yes, where the auditor can obtain sufficient and reliable evidence remotely. Document reviews, interviews and system demonstrations can often be conducted online. Processes involving physical operations, equipment or workplace conditions may require an on-site visit.",
                    },
                },
                {
                    "@type": "Question",
                    name: "How often should a risk-based internal audit programme be reviewed?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "I would establish regular review intervals based on the organisation's size, complexity and rate of change. A quarterly review may be suitable for some organisations. Significant incidents, operational changes, customer complaints or recurring findings may justify an earlier review.",
                    },
                },
            ],
        },
    ],
};

export default function RiskBasedInternalAuditProgrammePage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <RiskBasedInternalAuditProgrammeBlogContent />
        </>
    );
}
