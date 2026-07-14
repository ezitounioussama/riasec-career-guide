"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { RIASEC_ORDER, RIASEC_TYPES } from "@/lib/data/riasec";
import { TriqiLogo } from "@/components/Logo";
import { InstagramIcon } from "@/components/icons";

const INSTAGRAM_URL = "https://www.instagram.com/triqi_education";

export default function HomePage() {
  const { t, tx } = useLanguage();

  const features = [
    { title: t("home.feature1.title"), desc: t("home.feature1.desc"), icon: "📊" },
    { title: t("home.feature2.title"), desc: t("home.feature2.desc"), icon: "🎯" },
    { title: t("home.feature3.title"), desc: t("home.feature3.desc"), icon: "🏛️" },
    { title: t("home.feature4.title"), desc: t("home.feature4.desc"), icon: "📈" },
    { title: t("home.feature5.title"), desc: t("home.feature5.desc"), icon: "📄" },
  ];

  return (
    <div>
      {/* Hero — dark navy, gold accents */}
      <section className="relative overflow-hidden bg-navy-deep">
        <div
          className="absolute -top-24 end-[-6rem] h-80 w-80 rounded-full bg-triqi-gold opacity-20 blur-3xl"
          aria-hidden
        />
        <div
          className="absolute bottom-[-8rem] start-[-6rem] h-72 w-72 rounded-full bg-triqi-gold-dark opacity-20 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-4 py-20 text-center">
          <div className="flex justify-center">
            <TriqiLogo size={92} className="drop-shadow-[0_10px_30px_rgba(221,180,72,0.35)]" />
          </div>
          <span className="mt-6 inline-block rounded-full border border-triqi-gold/40 bg-white/5 px-4 py-1.5 text-sm font-semibold text-triqi-gold-pale">
            {t("home.hero.badge")}
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-extrabold leading-tight text-white md:text-5xl">
            <span className="gold-text">{t("home.hero.title")}</span>
          </h1>
          <p className="mx-auto mt-3 text-lg font-semibold text-triqi-gold-pale">{t("brand.tagline2")}</p>
          <p className="mx-auto mt-5 max-w-2xl text-base text-triqi-gold-pale/70">{t("home.hero.desc")}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/test" className="btn-primary text-base">
              {t("home.hero.cta")} →
            </Link>
            <a href="#types" className="btn-on-dark text-base">
              {t("home.hero.secondary")}
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="card p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-triqi-cream text-2xl">
                {f.icon}
              </div>
              <h3 className="mt-3 font-display text-lg font-bold text-triqi-navy">{f.title}</h3>
              <p className="mt-1 text-sm text-triqi-navy/70">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Six dimensions */}
      <section id="types" className="bg-warm-wash">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center font-display text-3xl font-extrabold text-triqi-navy">
            {t("home.types.title")}
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {RIASEC_ORDER.map((code) => {
              const type = RIASEC_TYPES[code];
              return (
                <div key={code} className="card overflow-hidden">
                  <div className="flex items-center gap-3 p-5" style={{ borderTop: `4px solid ${type.color}` }}>
                    <span
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl font-extrabold text-white"
                      style={{ backgroundColor: type.color }}
                    >
                      {code}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold" style={{ color: type.color }}>
                        {tx(type.name)}
                      </h3>
                      <p className="text-xs font-semibold text-triqi-navy/50">{tx(type.tagline)}</p>
                    </div>
                  </div>
                  <div className="px-5 pb-5">
                    <p className="text-sm text-triqi-navy/75">{tx(type.description)}</p>
                    <p className="mt-3 text-xs font-semibold text-triqi-navy/45">{tx(type.traits)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Instagram community */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="relative overflow-hidden rounded-xl2 bg-navy-deep px-6 py-12 text-center shadow-soft">
          <div className="absolute -top-16 end-10 h-40 w-40 rounded-full bg-triqi-gold opacity-20 blur-3xl" aria-hidden />
          <div className="relative flex flex-col items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-flow text-triqi-navy shadow-gold">
              <InstagramIcon size={30} />
            </div>
            <h2 className="mt-5 font-display text-2xl font-extrabold text-white">{t("social.cta")}</h2>
            <p className="mt-2 max-w-md text-sm text-triqi-gold-pale/70">{t("social.desc")}</p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-6 text-base"
            >
              <InstagramIcon size={18} /> {t("social.handle")}
            </a>
            <p className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-triqi-gold-pale/60">
              {t("brand.madeIn")} 🇲🇦
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
