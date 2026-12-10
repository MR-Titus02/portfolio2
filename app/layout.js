import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Footer from "./components/footer";
import ScrollToTop from "./components/helper/scroll-to-top";
import Navbar from "./components/navbar";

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

export const metadata = {
  title: "Titus Senthilkumaran — Software Engineer | Full-Stack, AI & Infrastructure",
  description:
    "Software Engineer building at the intersection of Full-Stack Development, AI Engineering, Workflow Automation, and Self-Hosted Infrastructure.",
  keywords: [
    "Titus Senthilkumaran",
    "Software Engineer",
    "Full-Stack Developer",
    "AI Engineering",
    "Workflow Automation",
    "n8n",
    "Docker",
    "Infrastructure Engineering",
    "Cybersecurity",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <head>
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
      </head>

      <body className="font-sans bg-[#060a14] text-slate-200 antialiased selection:bg-emerald-500/20 selection:text-emerald-300">
        <ToastContainer theme="dark" position="bottom-right" />

        {/* Subtle technical background grid & ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute inset-0 bg-tech-grid opacity-[0.22]" />
          <div className="absolute -top-40 left-1/2 h-[32rem] w-[54rem] -translate-x-1/2 rounded-full bg-cyan-500/[0.06] blur-[120px]" />
          <div className="absolute top-[40%] -right-40 h-[28rem] w-[28rem] rounded-full bg-emerald-500/[0.05] blur-[120px]" />
        </div>

        <Navbar />

        <main className="relative mx-auto min-h-screen px-5 sm:px-8 lg:max-w-[72rem] xl:max-w-[78rem] pt-20">
          {children}
          <ScrollToTop />
        </main>

        <Footer />
      </body>
    </html>
  );
}
