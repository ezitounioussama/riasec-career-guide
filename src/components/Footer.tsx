"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { TriqiLogo } from "./Logo";
import { InstagramIcon } from "./icons";

const INSTAGRAM_URL = "https://www.instagram.com/triqi_education";

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="no-print bg-navy-deep text-triqi-gold-pale">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col items-center gap-5 text-center">
          <div className="flex items-center gap-3">
            <TriqiLogo size={44} />
            <div className="text-start leading-none">
              <div className="font-display text-xl font-extrabold text-white">TRIQI</div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.25em] text-triqi-gold">
                Education
              </div>
            </div>
          </div>

          <p className="max-w-md text-sm text-triqi-gold-pale/80">
            🧭 {t("brand.tagline1")} · 🎯 {t("brand.tagline2")}
          </p>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-triqi-gold/40 bg-white/5 px-5 py-2.5 text-sm font-semibold text-triqi-gold-pale transition-colors hover:bg-white/10"
          >
            <InstagramIcon size={18} />
            {t("social.handle")}
          </a>

          <div className="mt-2 flex flex-col items-center gap-1 text-xs text-triqi-gold-pale/50">
            <span className="inline-flex items-center gap-1.5 font-semibold text-triqi-gold-pale/70">
              {t("brand.madeIn")} 🇲🇦
            </span>
            <span>
              TRIQI Education · © 2026 · {t("footer.rights")}
            </span>
            <span>{t("footer.disclaimer")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
