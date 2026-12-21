import type { Metadata } from "next";
import WhatShouldYouCheckInSupplierAuditsInManufacturingBlogContent from "./WhatShouldYouCheckInSupplierAuditsInManufacturingBlogContent";

const pageUrl = "https://iaudit.global/blog/what-should-you-check-in-supplier-audits-in-manufacturing";
const ogImage = "https://iaudit.global/images/blog/what-should-you-check-in-supplier-audits-in-manufacturing.jpg";
const title = "Manufacturing Supplier Audit Checklist for ISO 9001";
const description =
    "Use this manufacturing supplier audit checklist to review production controls, batch traceability, product release and corrective actions. See what evidence to request.";

export const metadata: Metadata = {
    title,
    description,
    keywords: [
        "manufacturing supplier audit checklist",
        "ISO 9001 supplier audit",
        "supplier audits in manufacturing",
        "batch traceability supplier audit",
        "ISO 9001 clause 8.4",
        "second-party audit manufacturing",
        "supplier corrective actions",
        "manufacturing audit checklists",
        "ISO 9001 manufacturing checklist",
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
            headline: "Supplier Audits in Manufacturing: What Should You Check?",
            alternativeHeadline: title,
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
                "manufacturing supplier audit",
                "ISO 9001",
                "batch traceability",
                "supplier checklist",
                "corrective actions",
            ],
            articleSection: "Manufacturing",
        },
        {
            "@type": "FAQPage",
            "@id": `${pageUrl}#faq`,
            mainEntity: [
                {
                    "@type": "Question",
                    name: "What is a supplier audit in manufacturing?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "A supplier audit examines how a supplier makes, inspects and releases products against the buyer’s agreed requirements. When the buyer or someone acting on its behalf carries it out, it’s a second-party audit. I focus on the site and processes responsible for the parts we buy.",
                    },
                },
                {
                    "@type": "Question",
                    name: "When should you audit a supplier under ISO 9001?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "ISO 9001 clause 8.4 requires manufacturers to evaluate, monitor and control external providers. I consider an audit when approving a new supplier or site, outsourcing a critical process or investigating recurring defects. I set the frequency and scope based on supplier performance, the risks of the work and applicable customer requirements.",
                    },
                },
                {
                    "@type": "Question",
                    name: "What documents should you request before a supplier audit?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "I ask for the purchase order, current drawings or specifications, process flow and inspection instructions. I also review recent rejects, complaints, process changes and open corrective actions. These records help me choose which production activities to observe and which batches to sample.",
                    },
                },
                {
                    "@type": "Question",
                    name: "What should a manufacturing supplier audit checklist include?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "I include checks for drawing revisions, production controls, operator competence, calibration, batch traceability, final release and rejected material. Where the supplier outsources work, I check how requirements reach the subcontractor. For each question, I add a prompt for the record, transaction or activity I want to examine.",
                    },
                },
                {
                    "@type": "Question",
                    name: "How do you verify batch traceability during a supplier audit?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "I select a shipped lot and trace it back through its release approval, inspection results and production records. For a heat-treated batch, I check the record connecting the shipment to the treatment run. If the shipping label and treatment certificate use different identifiers, I ask the supplier to show how those references are linked.",
                    },
                },
                {
                    "@type": "Question",
                    name: "How do you follow up on supplier audit findings?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "I record the unmet requirement and supporting evidence, then agree who will respond and when. If shipped parts could be affected, I ask the supplier to establish which lots are involved and what containment is in place. Once the change is implemented, I use later production records to verify the corrective action before closure.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Where can I get a free checklist for a manufacturing supplier audit?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Start with iAudit Global’s ISO 9001 manufacturing checklist for questions on production controls, traceability and calibration. Add the requirements from your purchase order, drawing and supplier quality agreement to tailor it to the visit. Get the free manufacturing audit checklists.",
                    },
                },
            ],
        },
    ],
};

export default function WhatShouldYouCheckInSupplierAuditsInManufacturingPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <WhatShouldYouCheckInSupplierAuditsInManufacturingBlogContent />
        </>
    );
}
