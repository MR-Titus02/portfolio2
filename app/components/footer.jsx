import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiTryhackme } from "react-icons/si";
import { HiOutlineMail } from "react-icons/hi";
import { personalData } from "@/utils/data/personal-data";

export default function Footer() {
  return (
    <footer className="relative z-10 mt-20 border-t border-slate-800/80 bg-[#050811]/90 backdrop-blur-md text-slate-400">
      <div className="section-divider" />
      <div className="mx-auto flex flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8 lg:max-w-[72rem] xl:max-w-[78rem]">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <p className="text-sm font-medium text-slate-200">
            {personalData.name}
          </p>
          <p className="font-mono text-xs text-slate-500">
            Software Engineer · Full-Stack, AI, Automation &amp; Infrastructure · {personalData.location}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href={personalData.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-md p-2 text-slate-400 transition-colors hover:bg-slate-800/60 hover:text-white"
          >
            <FaGithub className="h-4 w-4" />
          </Link>
          <Link
            href={personalData.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-md p-2 text-slate-400 transition-colors hover:bg-slate-800/60 hover:text-cyan-400"
          >
            <FaLinkedin className="h-4 w-4" />
          </Link>
          <Link
            href={personalData.tryHackMe}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TryHackMe"
            className="rounded-md p-2 text-slate-400 transition-colors hover:bg-slate-800/60 hover:text-emerald-400"
          >
            <SiTryhackme className="h-4 w-4" />
          </Link>
          <a
            href={`mailto:${personalData.email}`}
            aria-label="Email"
            className="rounded-md p-2 text-slate-400 transition-colors hover:bg-slate-800/60 hover:text-emerald-400"
          >
            <HiOutlineMail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
