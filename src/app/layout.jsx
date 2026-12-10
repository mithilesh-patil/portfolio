import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
});
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

// NEXT_PUBLIC_SITE_URL (.env) makes preview-image and canonical URLs absolute.
// Until the site is deployed it is empty, so the canonical tag is dropped.
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");

const title = "Mithilesh Patil · Frontend Developer (ReactJS)";
const description =
  "Enterprise admin panels for Logistics, CRM, Banking & Healthcare — React, Next.js, Bootstrap, RBAC, PDF / Excel reports.";

export const metadata = {
  ...(siteUrl && { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } }),
  title: "Mithilesh Patil · Frontend Developer",
  description:
    "Mithilesh Patil — Frontend Developer (ReactJS) from Surat building enterprise admin panels for logistics, CRM, banking and healthcare.",
  authors: [{ name: "Mithilesh Narendra Patil" }],
  keywords: [
    "Mithilesh Patil",
    "Frontend Developer",
    "ReactJS Developer",
    "Next.js",
    "Bootstrap",
    "Surat",
    "Gujarat",
    "Admin Panel",
    "Portfolio",
  ],
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Mithilesh Patil",
    title,
    description,
    url: "/",
    images: [
      {
        url: "/og-image.jpg?v=3",
        width: 1200,
        height: 630,
        alt: "Mithilesh Patil — Frontend Developer (ReactJS)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "Enterprise admin panels for Logistics, CRM, Banking & Healthcare.",
    images: ["/og-image.jpg?v=3"],
  },
};

export const viewport = {
  themeColor: "#080808",
};

// Apply the saved theme before first paint so there is no dark/light flash.
const themeScript = `try {
  if (localStorage.getItem("theme") === "light") {
    document.documentElement.dataset.theme = "light";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#f5f4f3");
  }
} catch (e) {}`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preload" as="image" href="/photo.jpg" type="image/jpeg" />
      </head>
      <body>{children}</body>
    </html>
  );
}
