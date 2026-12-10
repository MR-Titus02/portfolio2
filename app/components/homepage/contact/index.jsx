import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiTryhackme } from "react-icons/si";
import { FiMail, FiMapPin, FiDownload, FiArrowUpRight } from "react-icons/fi";
import { contactsData } from "@/utils/data/contactsData";
import ContactForm from "./contact-form";

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-16 lg:py-24">
      <div className="section-divider mb-16" />

      <div className="mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          10 / Contact
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Let&apos;s Build Something Reliable
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Open to software engineering opportunities, full-stack &amp; AI systems work, and technical collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Direct Contact Form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        {/* Right: Direct Links & CV */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="glass-panel rounded-xl p-6 space-y-5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-cyan-400">
              Direct Channels
            </h3>

            <a
              href={`mailto:${contactsData.email}`}
              className="flex items-center gap-3.5 rounded-lg border border-slate-800/80 bg-slate-900/60 p-3.5 transition-colors hover:border-emerald-500/40"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                <FiMail className="h-4 w-4" />
              </span>
              <div>
                <div className="font-mono text-[10px] uppercase text-slate-500">Email</div>
                <div className="text-sm font-medium text-white">{contactsData.email}</div>
              </div>
            </a>

            <div className="flex items-center gap-3.5 rounded-lg border border-slate-800/80 bg-slate-900/60 p-3.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400">
                <FiMapPin className="h-4 w-4" />
              </span>
              <div>
                <div className="font-mono text-[10px] uppercase text-slate-500">Location</div>
                <div className="text-sm font-medium text-white">{contactsData.location}</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 pt-1">
              <Link
                href={contactsData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-xs text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
              >
                <FaGithub className="h-5 w-5" />
                <span>GitHub</span>
              </Link>
              <Link
                href={contactsData.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-xs text-slate-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
              >
                <FaLinkedin className="h-5 w-5" />
                <span>LinkedIn</span>
              </Link>
              <Link
                href={contactsData.tryHackMe}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-xs text-slate-300 transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
              >
                <SiTryhackme className="h-5 w-5" />
                <span>TryHackMe</span>
              </Link>
            </div>
          </div>

          <a
            href={contactsData.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel group flex items-center justify-between rounded-xl border-emerald-500/30 p-5 transition-all hover:border-emerald-400/60 hover:bg-emerald-500/[0.06]"
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                <FiDownload className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm font-semibold text-white">
                  Download Curriculum Vitae
                </div>
                <div className="font-mono text-xs text-slate-400">
                  PDF Format · Updated Profile
                </div>
              </div>
            </div>
            <FiArrowUpRight className="h-5 w-5 text-emerald-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
