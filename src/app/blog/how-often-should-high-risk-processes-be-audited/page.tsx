import type { Metadata } from "next";
import HighRiskProcessAuditFrequencyBlogContent from "./HighRiskProcessAuditFrequencyBlogContent";

const pageUrl = "https://iaudit.global/blog/how-often-should-high-risk-processes-be-audited";
const ogImage = "https://iaudit.global/images/blog/how-often-should-high-risk-processes-be-audited.jpg";
const title = "How Often Should High-Risk Processes Be Audited? | ISO 9001";
const description =
    "Learn how to determine audit frequency for high-risk processes under ISO 9001, when to increase audit frequency and when to extend audit intervals.";

export const metadata: Metadata = {
    title,
    description,
    keywords: [
        "how often should high-risk processes be audited",
        "ISO 9001 audit frequency",
        "high-risk process internal audit",
        "internal audit frequency ISO 9001",
        "when to increase audit frequency",
        "extend audit intervals",
        "ISO 9001 clause 9.2",
        "risk-based internal audit",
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
        images: [{ url: ogImage, width: 1200, height: 675, alt: "How Often Should High-Risk Processes Be Audited?" }],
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
            alternativeHeadline: "How Often Should High-Risk Processes Be Audited?",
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
                "ISO 9001 audit frequency",
                "high-risk processes",
                "internal audit intervals",
                "clause 9.2",
                "risk-based auditing",
            ],
            articleSection: "Internal Auditing",
        },
        {
            "@type": "FAQPage",
            "@id": `${pageUrl}#faq`,
            mainEntity: [
                {
                    "@type": "Question",
                    name: "Does ISO 9001 require annual internal audits?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "ISO 9001 requires internal audits at planned intervals. It does not specify that every process must be audited annually. Organisations must establish appropriate intervals based on process importance, previous audit results and relevant changes.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Should high-risk processes be audited every month?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Monthly audits may be appropriate where a process has recurring failures, ineffective controls or significant unresolved findings. I would review whether monthly audits remain necessary once the process demonstrates consistent improvement.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Can a high-risk process be audited once a year?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Yes, where the organisation can demonstrate effective controls, reliable monitoring and consistent performance. I would also check applicable regulatory, contractual and customer requirements before agreeing to an annual audit interval.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Should an internal audit be conducted after every major process change?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Significant changes should prompt a review of the audit programme. Depending on the risks involved, I may schedule a targeted audit once the revised process has operated long enough to provide meaningful evidence.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Does continuous monitoring reduce the need for internal audits?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Continuous monitoring can provide valuable evidence when determining internal audit frequency. However, internal audits are still required to evaluate whether the monitoring arrangements themselves are reliable and whether the management system remains effective.",
                    },
                },
            ],
        },
    ],
};

export default function HighRiskProcessAuditFrequencyPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <HighRiskProcessAuditFrequencyBlogContent />
        </>
    );
}
