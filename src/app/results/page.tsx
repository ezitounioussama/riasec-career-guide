"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { loadAnswers, clearAnswers } from "@/lib/store";
import { computeScores, matchSpecializations, Answers, Scores } from "@/lib/scoring";
import { RIASEC_TYPES } from "@/lib/data/riasec";
import { INSTITUTIONS } from "@/lib/data/institutions";
import { getSpecialization } from "@/lib/data/specializations";
import { RiasecRadar, RiasecBars } from "@/components/ResultsCharts";
import { exportNodeToPdf } from "@/lib/pdf";
import { TriqiLogo } from "@/components/Logo";

export default function ResultsPage() {
  const { t, tx, lang } = useLanguage();
  const router = useRouter();
  const [answers, setAnswers] = useState<Answers | null>(null);
  const [ready, setReady] = useState(false);
  const [exporting, setExporting] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setAnswers(loadAnswers());
    setReady(true);
  }, []);

  const scores: Scores | null = useMemo(() => (answers ? computeScores(answers) : null), [answers]);
  const matches = useMemo(() => (scores ? matchSpecializations(scores, 6) : []), [scores]);

  const topSpecIds = useMemo(() => matches.map((m) => m.spec.id), [matches]);

  // Institutions offering any recommended specialization, ranked by overlap.
  const institutions = useMemo(() => {
    return INSTITUTIONS.map((inst) => {
      const offered = inst.specializations.filter((s) => topSpecIds.includes(s));
      return { inst, offered };
    })
      .filter((x) => x.offered.length > 0)
      .sort((a, b) => b.offered.length - a.offered.length || a.inst.minAverage - b.inst.minAverage);
  }, [topSpecIds]);

  function retake() {
    clearAnswers();
    router.push("/test");
  }

  async function download() {
    if (!reportRef.current) return;
    setExporting(true);
    try {
      await exportNodeToPdf(reportRef.current, `TRIQI-report-${scores?.hollandCode ?? "profile"}.pdf`);
    } finally {
      setExporting(false);
    }
  }

  if (!ready) {
    return <div className="mx-auto max-w-6xl px-4 py-24 text-center text-triqi-navy/60">…</div>;
  }

  if (!scores) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <div className="text-5xl">🧭</div>
        <h1 className="mt-4 text-2xl font-extrabold text-triqi-navy">{t("results.empty")}</h1>
        <Link href="/test" className="btn-primary mt-6">
          {t("results.startTest")} →
        </Link>
      </div>
    );
  }

  const today = new Date().toLocaleDateString(lang === "ar" ? "ar" : lang === "fr" ? "fr-FR" : "en-GB");
  const topThree = scores.ranked.slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      {/* Actions */}
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold text-triqi-navy">{t("results.title")}</h1>
        <div className="flex flex-wrap gap-2">
          <button onClick={retake} className="btn-ghost">
            ↻ {t("results.retake")}
          </button>
          <button onClick={download} disabled={exporting} className="btn-primary disabled:opacity-60">
            {exporting ? t("results.generating") : `⬇ ${t("results.download")}`}
          </button>
        </div>
      </div>

      {/* Printable report */}
      <div ref={reportRef} className="space-y-6 bg-white p-1">
        {/* Report header (visible in PDF) */}
        <div className="rounded-xl2 bg-navy-deep p-6 shadow-soft">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <TriqiLogo size={52} />
              <div>
                <p className="text-sm font-semibold text-triqi-gold-pale">{t("app.title")}</p>
                <h2 className="font-display text-2xl font-extrabold text-white">{t("results.reportFor")}</h2>
              </div>
            </div>
            <div className="text-end text-sm text-triqi-gold-pale/80">
              <p>
                {t("results.reportDate")}: {today}
              </p>
              <p className="mt-1 font-semibold">{t("social.handle")}</p>
            </div>
          </div>
        </div>

        {/* Holland code + profile */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="card p-6 lg:col-span-1">
            <p className="text-sm font-semibold text-triqi-navy/60">{t("results.hollandCode")}</p>
            <div className="mt-3 flex gap-2">
              {topThree.map((code) => (
                <span
                  key={code}
                  className="flex h-16 w-16 items-center justify-center rounded-2xl text-2xl font-extrabold text-white shadow-soft"
                  style={{ backgroundColor: RIASEC_TYPES[code].color }}
                >
                  {code}
                </span>
              ))}
            </div>
            <div className="mt-4 space-y-1">
              {topThree.map((code) => (
                <p key={code} className="text-sm font-semibold" style={{ color: RIASEC_TYPES[code].color }}>
                  {code} — {tx(RIASEC_TYPES[code].name)}{" "}
                  <span className="text-triqi-navy/50">({scores.percent[code]}%)</span>
                </p>
              ))}
            </div>
          </div>

          <div className="card p-6 lg:col-span-2">
            <h3 className="text-lg font-bold text-triqi-navy">{t("results.profileTitle")}</h3>
            <div className="mt-3 space-y-3">
              {topThree.map((code) => (
                <div key={code} className="flex gap-3">
                  <span
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white"
                    style={{ backgroundColor: RIASEC_TYPES[code].color }}
                  >
                    {code}
                  </span>
                  <p className="text-sm text-triqi-navy/80">{tx(RIASEC_TYPES[code].description)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card p-6">
            <h3 className="mb-2 text-lg font-bold text-triqi-navy">{t("results.radarTitle")}</h3>
            <RiasecRadar percent={scores.percent} />
          </div>
          <div className="card p-6">
            <h3 className="mb-2 text-lg font-bold text-triqi-navy">{t("results.barTitle")}</h3>
            <RiasecBars percent={scores.percent} />
          </div>
        </div>

        {/* Analysis (all six) */}
        <div className="card p-6">
          <h3 className="text-lg font-bold text-triqi-navy">{t("results.analysisTitle")}</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {scores.ranked.map((code) => {
              const type = RIASEC_TYPES[code];
              return (
                <div key={code} className="rounded-2xl border border-triqi-cream-200 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold" style={{ color: type.color }}>
                      {code} · {tx(type.name)}
                    </span>
                    <span className="text-sm font-extrabold text-triqi-navy">{scores.percent[code]}%</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-triqi-cream-200">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${scores.percent[code]}%`, backgroundColor: type.color }}
                    />
                  </div>
                  <p className="mt-2 text-xs text-triqi-navy/60">{tx(type.traits)}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Specializations */}
        <div className="card p-6">
          <h3 className="text-lg font-bold text-triqi-navy">{t("results.specTitle")}</h3>
          <p className="text-sm text-triqi-navy/60">{t("results.specDesc")}</p>
          <div className="mt-4 space-y-3">
            {matches.map(({ spec, score }) => (
              <div key={spec.id} className="rounded-2xl border border-triqi-cream-200 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-bold text-triqi-navy">{tx(spec.name)}</h4>
                      <span className="rounded-full bg-triqi-cream px-2 py-0.5 text-xs font-bold text-triqi-navy">
                        {spec.code.join("")}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-triqi-navy/70">{tx(spec.description)}</p>
                  </div>
                  <div className="shrink-0 text-center">
                    <div className="text-2xl font-extrabold gold-text">{score}%</div>
                    <div className="text-[10px] font-semibold text-triqi-navy/50">{t("results.match")}</div>
                  </div>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-triqi-cream-200">
                  <div className="h-full rounded-full bg-gold-flow" style={{ width: `${score}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Institutions */}
        <div className="card p-6">
          <h3 className="text-lg font-bold text-triqi-navy">{t("results.institutionsTitle")}</h3>
          <p className="text-sm text-triqi-navy/60">{t("results.institutionsDesc")}</p>
          <div className="mt-4 space-y-4">
            {institutions.map(({ inst, offered }) => (
              <div key={inst.id} className="rounded-2xl border border-triqi-cream-200 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h4 className="text-lg font-bold text-triqi-navy">{tx(inst.name)}</h4>
                    <p className="text-sm text-triqi-navy/60">
                      {tx(inst.type)} · {t("results.city")}: {tx(inst.city)}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-triqi-cream-200 px-3 py-1 text-xs font-bold text-triqi-navy">
                      {t("results.minAverage")}: {inst.minAverage}/20
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        inst.hasCompetition ? "bg-triqi-gold-pale text-triqi-gold-dark" : "bg-triqi-cream-200 text-triqi-navy"
                      }`}
                    >
                      {t("results.competition")}: {inst.hasCompetition ? t("results.competitionYes") : t("results.competitionNo")}
                    </span>
                  </div>
                </div>

                {/* Offered recommended specs */}
                <div className="mt-3">
                  <p className="text-xs font-semibold text-triqi-navy/50">{t("results.offeredSpecs")}</p>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {offered.map((sid) => {
                      const s = getSpecialization(sid);
                      return (
                        <span key={sid} className="rounded-full bg-triqi-cream px-2.5 py-1 text-xs font-semibold text-triqi-navy">
                          {s ? tx(s.name) : sid}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Requirements */}
                <div className="mt-3 rounded-xl bg-triqi-cream/50 p-3">
                  <p className="text-xs font-bold text-triqi-navy/70">{t("results.admission")}</p>
                  <p className="mt-1 text-sm text-triqi-navy/80">{tx(inst.requirements)}</p>
                </div>

                {/* Thresholds */}
                <div className="mt-3">
                  <p className="text-xs font-bold text-triqi-navy/70">{t("results.thresholds")}</p>
                  <div className="mt-2 grid grid-cols-4 gap-2">
                    {inst.thresholds.map((th) => (
                      <div key={th.year} className="rounded-xl border border-triqi-cream-200 bg-white p-2 text-center">
                        <div className="text-[10px] font-semibold text-triqi-navy/50">{th.year}</div>
                        <div className="text-base font-extrabold text-triqi-navy">{th.value.toFixed(1)}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="px-2 text-center text-xs text-triqi-navy/40">{t("footer.disclaimer")}</p>
      </div>
    </div>
  );
}
