"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Cell,
  Tooltip,
} from "recharts";
import { RiasecCode, RIASEC_ORDER, RIASEC_TYPES } from "@/lib/data/riasec";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function RiasecRadar({ percent }: { percent: Record<RiasecCode, number> }) {
  const { tx } = useLanguage();
  const data = RIASEC_ORDER.map((code) => ({
    code,
    label: `${code} · ${tx(RIASEC_TYPES[code].name)}`,
    value: percent[code],
  }));

  return (
    <ResponsiveContainer width="100%" height={320}>
      <RadarChart data={data} outerRadius="72%">
        <PolarGrid stroke="#E0D5B8" />
        <PolarAngleAxis dataKey="label" tick={{ fontSize: 12, fontWeight: 600 }} />
        <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 10 }} stroke="#C7B89A" />
        <Radar dataKey="value" stroke="#243C56" fill="#DDB448" fillOpacity={0.4} strokeWidth={2} />
      </RadarChart>
    </ResponsiveContainer>
  );
}

export function RiasecBars({ percent }: { percent: Record<RiasecCode, number> }) {
  const { tx } = useLanguage();
  const data = RIASEC_ORDER.map((code) => ({
    code,
    label: tx(RIASEC_TYPES[code].name),
    value: percent[code],
    color: RIASEC_TYPES[code].color,
  }));

  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
        <XAxis dataKey="code" tick={{ fontSize: 13, fontWeight: 700 }} axisLine={false} tickLine={false} />
        <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={30} />
        <Tooltip
          cursor={{ fill: "#FBF7EC" }}
          formatter={(v: number) => [`${v}%`, ""]}
          labelFormatter={(code) => tx(RIASEC_TYPES[code as RiasecCode].name)}
          contentStyle={{ borderRadius: 12, border: "1px solid #F3ECD9", fontSize: 13 }}
        />
        <Bar dataKey="value" radius={[8, 8, 0, 0]}>
          {data.map((d) => (
            <Cell key={d.code} fill={d.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
