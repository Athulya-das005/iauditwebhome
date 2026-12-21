import type { Metadata } from "next";
import CommonIso9001AuditFindingsManufacturingBlogContent from "./CommonIso9001AuditFindingsManufacturingBlogContent";

const pageUrl = "https://iaudit.global/blog/common-iso-9001-nonconformities-manufacturing";
const ogImage = "https://iaudit.global/images/blog/common-iso-9001-nonconformities-manufacturing.jpg";
const title = "Common ISO 9001 Audit Findings in Manufacturing";
const description =
    "See nine common ISO 9001 audit findings in manufacturing, with clause references, evidence to check and a free manufacturing audit checklist.";

export const metadata: Metadata = {
    title,
    description,
    keywords: [
        "common ISO 9001 audit findings manufacturing",
        "ISO 9001 nonconformities manufacturing",
        "ISO 9001:2026 manufacturing audit",
        "overdue calibration ISO 9001",
        "batch traceability ISO 9001",
        "manufacturing audit checklist",
        "ISO 9001 clause 8.6",
        "ISO 9001 clause 8.7",
        "corrective action verification",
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
            alternativeHeadline: "Common ISO 9001 Nonconformities in Manufacturing",
            description,
            url: pageUrl,
            inLanguage: "en-GB",
            author: {
                "@type": "Person",
                name: "Mathew Chiweda",
                url: "https://iaudit.global/author/mathew-chiweda",
            },
            publisher: { "@id": "https://iaudit.global/#organization" },
            datePublished: "2026-08-19",
            dateModified: "2026-12-21",
            mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
            image: ogImage,
            keywords: [
                "ISO 9001 audit findings",
                "manufacturing nonconformities",
                "calibration",
                "traceability",
                "corrective action",
            ],
            articleSection: "ISO 9001",
        },
        {
            "@type": "FAQPage",
            "@id": `${pageUrl}#faq`,
            mainEntity: [
                {
                    "@type": "Question",
                    name: "What are common ISO 9001 audit findings in manufacturing?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Examples include an operator using an obsolete drawing, a line restarting before a required first-off inspection, or a gauge being used after its calibration due date. I also check for gaps in supplier approval, batch traceability, operator competence, product release and corrective action follow-up.",
                    },
                },
                {
                    "@type": "Question",
                    name: "When should you raise a nonconformity in a manufacturing audit?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "I raise a nonconformity when objective evidence shows that a specific requirement was missed. The requirement may come from ISO 9001, a customer specification or an internal procedure. I record what applied, what I examined and where the gap occurred. How to distinguish a nonconformity from other audit findings.",
                    },
                },
                {
                    "@type": "Question",
                    name: "What should you check if a gauge is past its calibration due date?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "I match the gauge ID and calibration history to the inspection records to establish when it was used. If the gauge was used for final acceptance outside its required calibration interval, I record the evidence and ask the process owner to assess which measurements and batches may be affected.",
                    },
                },
                {
                    "@type": "Question",
                    name: "How do you verify batch traceability during an ISO 9001 audit?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Where batch traceability is required, I select a shipped lot and trace it back through the release, production and material records. If parts were split, reworked or repacked, I check whether the records still connect them to the original lot.",
                    },
                },
                {
                    "@type": "Question",
                    name: "What is the difference between ISO 9001 clauses 8.6 and 8.7?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Clause 8.6 covers product release, including evidence that acceptance criteria were met and who authorised release. Clause 8.7 covers how the factory identifies and controls nonconforming outputs to prevent unintended use or shipment. A batch shipped before a required test and a rejected batch returned to stock illustrate the two issues.",
                    },
                },
                {
                    "@type": "Question",
                    name: "How can manufacturers prevent repeat ISO 9001 audit findings?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "I work with the process owner to understand what allowed the failure, then agree what evidence will show the change worked. If an overdue gauge was used for inspection, I’d check how the next gauge due for calibration is handled and review subsequent inspection records. How to verify corrective action before closure.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Where can I get a free ISO 9001 manufacturing audit checklist?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "iAudit Global offers a free ISO 9001 manufacturing audit checklist covering areas such as traceability, calibration and corrective actions. Use it to prepare questions and choose which jobs, shifts and records to sample. Get the free manufacturing audit checklists.",
                    },
                },
            ],
        },
    ],
};

export default function CommonIso9001AuditFindingsManufacturingPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <CommonIso9001AuditFindingsManufacturingBlogContent />
        </>
    );
}
