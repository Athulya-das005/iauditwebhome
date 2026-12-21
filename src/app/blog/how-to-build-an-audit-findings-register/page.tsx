import type { Metadata } from "next";
import HowToBuildAnAuditFindingsRegisterBlogContent from "./HowToBuildAnAuditFindingsRegisterBlogContent";

const pageUrl = "https://iaudit.global/blog/how-to-build-an-audit-findings-register";
const ogImage = "https://iaudit.global/images/blog/how-to-build-an-audit-findings-register.jpg";
const title = "How to Build an Audit Findings Register in Excel";
const description =
    "Build an audit findings register in Excel. Use finding IDs, action owners and review dates to track overdue work and record the evidence needed for closure.";

export const metadata: Metadata = {
    title,
    description,
    keywords: [
        "audit findings register Excel",
        "how to build an audit findings register",
        "ISO internal audit findings register",
        "audit finding ID",
        "corrective action tracking spreadsheet",
        "audit action owners",
        "overdue audit actions",
        "audit finding closure evidence",
        "Excel findings register",
        "ISO 9001 findings tracker",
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
        images: [{ url: ogImage, width: 1200, height: 675, alt: "How to Build an Audit Findings Register in Excel" }],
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
            alternativeHeadline: "How to Build an Audit Findings Register That Actually Gets Used",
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
                "audit findings register",
                "Excel audit tracker",
                "finding IDs",
                "action owners",
                "review dates",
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
                    name: "What is an audit findings register?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "An audit findings register is a shared record of findings that need a response or follow-up. I use the same finding ID in the register and the ISO internal audit report so anyone reviewing an open item can trace it back to the requirement and the original evidence.",
                    },
                },
                {
                    "@type": "Question",
                    name: "What columns should an Excel audit findings register include?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "I start with the finding ID, audit reference, finding summary, owner, next action, due date, review date and status. I also include an evidence link and space for the reviewer’s closure decision. Keeping the next action, responsible person and review date together makes the register easier to use during a meeting.",
                    },
                },
                {
                    "@type": "Question",
                    name: "How do you track multiple corrective actions against one finding?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Record the finding once in a Findings table. Give each task its own row in an Actions table and link it to the original finding ID. Each action can then have a different owner and deadline, while the management report still counts one finding.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Which statuses work best in an audit findings register?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "I use Awaiting response, Action agreed, Awaiting verification, Further action required and Closed. I keep Overdue as a separate flag. An entry marked “Awaiting verification, 12 days overdue” tells me the reviewer needs a reminder and the action owner has already done their part.",
                    },
                },
                {
                    "@type": "Question",
                    name: "What is the difference between an action due date and a review date?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "The due date is the owner’s deadline for completing an action. The review date tells me when to check the result. For example, a document controller might update a distribution list today, while the auditor needs to wait until the next checklist revision to see which version reaches the night shift.",
                    },
                },
                {
                    "@type": "Question",
                    name: "What should I check before closing an audit finding?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "I check that the agreed actions were completed and that the evidence shows the original problem was addressed. I record what I examined, who reviewed it and why closure was justified. If the process has yet to run, I keep the finding open and schedule a corrective action effectiveness check.",
                    },
                },
                {
                    "@type": "Question",
                    name: "When should a team move from Excel to audit management software?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "I’d consider dedicated software when the coordinator regularly has to reconcile site trackers, repair evidence links or rebuild action histories before a review. A useful test is to ask a colleague to run the next meeting from the register. Can they identify overdue actions, locate the evidence and see who needs to act?",
                    },
                },
            ],
        },
    ],
};

export default function HowToBuildAnAuditFindingsRegisterPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <HowToBuildAnAuditFindingsRegisterBlogContent />
        </>
    );
}
