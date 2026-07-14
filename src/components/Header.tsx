"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { LANGS } from "@/lib/i18n/translations";
import { TriqiLogo } from "./Logo";
import { InstagramIcon } from "./icons";

const INSTAGRAM_URL = "https://www.instagram.com/triqi_education";

export function Header() {
  const { t, lang, setLang } = useLanguage();
  const pathname = usePathname();

  const links = [
    { href: "/", label: t("nav.home") },
    { href: "/test", label: t("nav.test") },
    { href: "/results", label: t("nav.results") },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-triqi-cream-200 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <TriqiLogo size={38} />
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-extrabold tracking-tight text-triqi-navy">
              TRIQI
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-triqi-gold-dark">
              Education
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active ? "bg-triqi-cream text-triqi-navy" : "text-triqi-navy/60 hover:text-triqi-navy"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("social.follow")}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-triqi-navy text-triqi-gold-pale transition-transform hover:scale-105"
          >
            <InstagramIcon size={18} />
          </a>

          <div className="flex items-center gap-1 rounded-full border border-triqi-cream-200 bg-white p-1">
            {LANGS.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`rounded-full px-2.5 py-1 text-xs font-bold transition-colors ${
                  lang === l.code ? "bg-triqi-navy text-triqi-gold-pale" : "text-triqi-navy/50 hover:text-triqi-navy"
                }`}
                aria-pressed={lang === l.code}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
