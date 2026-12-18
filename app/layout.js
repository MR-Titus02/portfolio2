import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Footer from "./components/footer";
import ScrollToTop from "./components/helper/scroll-to-top";
import Navbar from "./components/navbar";
import Background3D from "./components/ui/background-3d";
import ScrollProgress from "./components/ui/scroll-progress";

import "./css/card.scss";
import "./css/globals.scss";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = "https://mr-titus02.is-a.dev";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Titus Senthilkumaran — Software Engineer | Full-Stack, AI & Infrastructure",
    template: "%s | Titus Senthilkumaran",
  },
  description:
    "Software Engineer building at the intersection of Full-Stack Development, AI Engineering, Workflow Automation, and Self-Hosted Infrastructure.",
  keywords: [
    "Titus Senthilkumaran",
    "Senthilkumaran Titus",
    "Software Engineer",
    "Full-Stack Developer",
    "AI Engineering",
    "Workflow Automation",
    "n8n",
    "Docker",
    "Infrastructure Engineering",
    "Cybersecurity",
    "Sri Lanka Software Engineer",
  ],
  authors: [{ name: "Titus Senthilkumaran", url: SITE_URL }],
  creator: "Titus Senthilkumaran",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Titus Senthilkumaran — Portfolio",
    title: "Titus Senthilkumaran — Software Engineer",
    description:
      "Building intelligent applications, automating workflows, and engineering reliable digital systems.",
    images: [
      {
        url: "/profile.jpeg",
        width: 800,
        height: 800,
        alt: "Titus Senthilkumaran — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Titus Senthilkumaran — Software Engineer",
    description:
      "Full-Stack Development · AI Engineering · Workflow Automation · Infrastructure",
    images: ["/profile.jpeg"],
  },
  verification: {
    google: [
      "bELWCpDTNXDRU4JRjyZeo7gw5rA5E4W5t7xfcXxIzR4",
      "n67FM8USfdrq3XBm_n0wghbhkrIBYjUYGdXIS_RmwCU",
    ],
  },
  icons: {
    icon: [
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/icon-48.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Titus Senthilkumaran",
      alternateName: "Titus Senthilkumaran Portfolio",
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Titus Senthilkumaran",
      alternateName: "Senthilkumaran Titus",
      url: SITE_URL,
      image: `${SITE_URL}/profile.jpeg`,
      jobTitle: "Software Engineer",
      description:
        "Software Engineer specializing in Full-Stack Application Development, AI Integration, Workflow Automation, Backend Engineering, and Infrastructure Deployment.",
      worksFor: {
        "@type": "Organization",
        name: "Jen Info Tech",
      },
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Sabaragamuwa University of Sri Lanka",
        },
        {
          "@type": "EducationalOrganization",
          name: "Uki Technology School",
        },
      ],
      address: {
        "@type": "PostalAddress",
        addressCountry: "LK",
      },
      sameAs: [
        "https://github.com/MR-Titus02",
        "https://linkedin.com/in/titus-senthilkumaran",
        "https://tryhackme.com/p/titusroxsan",
      ],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="overflow-x-hidden font-sans bg-[#060a14] text-slate-200 antialiased selection:bg-emerald-500/20 selection:text-emerald-300"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        {process.env.NEXT_PUBLIC_GTM && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GTM}`}
              strategy="afterInteractive"
            />
            <Script id="gtm-script" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GTM}');
              `}
            </Script>
          </>
        )}

        <ToastContainer theme="dark" position="bottom-right" />

        {/* Global top scroll progress beam */}
        <ScrollProgress />

        {/* Interactive 3D perspective network & aurora background */}
        <Background3D />

        <Navbar />

        <main className="relative z-10 mx-auto min-h-screen px-5 sm:px-8 lg:max-w-[72rem] xl:max-w-[78rem] pt-20">
          {children}
          <ScrollToTop />
        </main>

        <Footer />
      </body>
    </html>
  );
}
