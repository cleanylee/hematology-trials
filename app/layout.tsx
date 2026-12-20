import React from "react";
import type { Metadata } from "next";
import { GoogleAnalytics } from '@next/third-parties/google';
import { AudienceGate } from "@/components/AudienceGate";
import { HemaFooter, HemaStrip } from "@/components/Hema";
import "./globals.css";

export const metadata: Metadata = {
    metadataBase: new URL("https://trials.hematology.tw"),
    title: {
        default: "成大醫院血液科臨床試驗 | NCKUH Hematology Clinical Trials",
        template: "%s | NCKUH Hematology Trials"
    },
    description: "成大醫院血液科現行臨床試驗一覽:涵蓋白血病、淋巴瘤、骨髓瘤、骨髓增生疾病等。Active hematology clinical trials at National Cheng Kung University Hospital (NCKUH) — leukemia, lymphoma, myeloma, MPN. Find eligibility, status, and contact information.",
    keywords: [
        "成大醫院", "血液科", "臨床試驗", "NCKUH",
        "hematology", "clinical trials", "Taiwan",
        "leukemia", "lymphoma", "myeloma", "MDS", "MPN", "CLL", "AML", "CAR-T",
        "白血病", "淋巴瘤", "骨髓瘤"
    ],
    alternates: {
        canonical: "/",
    },
    openGraph: {
        title: "成大醫院血液科臨床試驗 | NCKUH Hematology Clinical Trials",
        description: "Dashboard for active hematology clinical trials at National Cheng Kung University Hospital.",
        url: "https://trials.hematology.tw",
        siteName: "NCKUH Hematology Trials",
        locale: "zh_TW",
        alternateLocale: ["en_US"],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "成大醫院血液科臨床試驗 | NCKUH Hematology Clinical Trials",
        description: "Active hematology clinical trials at National Cheng Kung University Hospital (NCKUH) — leukemia, lymphoma, myeloma, MPN.",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-snippet": -1,
            "max-image-preview": "large",
        },
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="zh-Hant">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
                {/* eslint-disable-next-line @next/next/no-page-custom-font */}
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+TC:wght@400;500;700&display=swap" rel="stylesheet" />
            </head>
            <body>
                <AudienceGate />
                <div className="flex min-h-screen flex-col">
                    <HemaStrip current="trials" maxWidth={1280} />
                    <div className="flex-1">{children}</div>
                    <HemaFooter maxWidth={1280}>
                        <p>臨床試驗資訊以最新版本計畫書為準 Clinical trial information is subject to the latest version of the Protocol.</p>
                        <p>國立成功大學醫學院附設醫院 內科部血液科 Division of Hematology, Department of Internal Medicine, National Cheng Kung University Hospital</p>
                        <p>70403 台南市北區勝利路 138 號 No. 138, Sheng Li Rd., 70403 North District, Tainan City, Taiwan｜06-235-3535 分機 4620 / +886-6-2353535 EXT 4620</p>
                    </HemaFooter>
                </div>
                <GoogleAnalytics gaId="G-6TY069VNRL" />
            </body>
        </html>
    );
}
