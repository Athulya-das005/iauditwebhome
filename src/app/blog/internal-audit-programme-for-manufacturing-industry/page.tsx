import type { Metadata } from "next";
import InternalAuditProgrammeForManufacturingBlogContent from "./InternalAuditProgrammeForManufacturingBlogContent";

const pageUrl = "https://iaudit.global/blog/internal-audit-programme-for-manufacturing-industry";
const ogImage = "https://iaudit.global/images/blog/internal-audit-programme-for-manufacturing-industry.jpg";
const title = "How to Build an Internal Audit Programme for Manufacturing";
const description =
    "Build an ISO 9001 internal audit programme for your factory. Prioritise processes, plan coverage across shifts and get free manufacturing audit checklists.";

export const metadata: Metadata = {
    title,
    description,
    keywords: [
        "internal audit programme for manufacturing",
        "ISO 9001 manufacturing audit programme",
        "factory internal audit plan",
        "manufacturing audit checklists",
        "ISO 9001 clause 9.2",
        "risk-based auditing manufacturing",
        "shift coverage internal audit",
        "manufacturing ISO audit software",
        "ISO 19011 audit programme",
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
            alternativeHeadline: "How to Build an Internal Audit Programme for Manufacturing",
            description,
            url: pageUrl,
            inLanguage: "en-GB",
            author: {
                "@type": "Person",
                name: "Mathew Chiweda",
                url: "https://iaudit.global/author/mathew-chiweda",
            },
            publisher: { "@id": "https://iaudit.global/#organization" },
            datePublished: "2026-12-21",
            dateModified: "2026-12-21",
            mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
            image: ogImage,
            keywords: [
                "manufacturing internal audit programme",
                "ISO 9001",
                "factory audits",
                "shift coverage",
                "manufacturing checklists",
            ],
            articleSection: "Internal Auditing",
        },
        {
            "@type": "FAQPage",
            "@id": `${pageUrl}#faq`,
            mainEntity: [
                {
                    "@type": "Question",
                    name: "What is an internal audit programme for manufacturing?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "An internal audit programme sets out which factory processes I’ll audit over a defined period, when I’ll audit them, who will carry out the work and how findings will be followed up. For each individual audit, I define the objective, scope and criteria in the audit plan.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Which processes should a manufacturing internal audit programme cover?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "I follow the product from order review and purchasing through goods receipt, production, inspection, release and dispatch. I also include support processes that affect product quality, such as maintenance, calibration, document control and operator competence. For outsourced work, I check how the factory specifies, approves and verifies what it receives.",
                    },
                },
                {
                    "@type": "Question",
                    name: "How often should manufacturers carry out ISO 9001 internal audits?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "ISO 9001 calls for audits at planned intervals. I set the frequency based on process importance, previous findings and changes in the factory, taking applicable customer or industry requirements into account. A new supplier or recurring defect may prompt me to bring an audit forward in the schedule.",
                    },
                },
                {
                    "@type": "Question",
                    name: "How do you decide which production shifts to audit?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "I look for differences in how shifts work, who supervises them and who can authorise product release. If the night shift handles incomplete deliveries through a different approval route, I schedule time to observe that route. I record which shifts and activities I actually sampled.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Who should carry out a manufacturing internal audit?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "I choose an auditor who can assess the process competently and impartially. For a specialist process such as heat treatment, I might pair an auditor from another department with a technical specialist. The specialist helps interpret the production records, and the auditor evaluates the evidence against the agreed criteria.",
                    },
                },
                {
                    "@type": "Question",
                    name: "How should audit findings change the next audit programme?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "I use findings to decide which controls need another look. If a batch was accepted without its required link to a treatment certificate, I check where else the same receiving procedure is used. Once the team implements a change, I schedule a review of live deliveries and record who owns the follow-up.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Where can I get a free manufacturing audit checklist?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "I’d start with iAudit Global’s ISO 9001 manufacturing checklist to prepare questions about production controls, batch traceability and calibration. The collection also includes ISO 14001 and ISO 45001 checklists. Get the free manufacturing audit checklists.",
                    },
                },
            ],
        },
    ],
};

export default function InternalAuditProgrammeForManufacturingPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <InternalAuditProgrammeForManufacturingBlogContent />
        </>
    );
}
