import type { ExperienceKind } from "../data/profile";

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

function monthIndex(value: string): number {
  const [yearPart, monthPart] = value.split("-");
  const year = Number(yearPart);
  const month = Number(monthPart);

  if (!Number.isInteger(year) || !Number.isInteger(month)) {
    return 0;
  }

  return year * 12 + (month - 1);
}

/** `2022-06` → `Jun 2022` */
export function formatMonth(value: string): string {
  const [yearPart, monthPart] = value.split("-");
  const index = Number(monthPart) - 1;
  const label = MONTH_NAMES[index];

  if (!label || !yearPart) {
    return value;
  }

  return `${label} ${yearPart}`;
}

/** `2022-06`, `2026-11` → `Jun 2022 – Nov 2026` */
export function formatRange(start: string, end: string): string {
  return `${formatMonth(start)} – ${formatMonth(end)}`;
}

/** Inclusive months, omitting a zero part: `2022-06`, `2026-11` → `4 yrs 6 mos` */
export function formatDuration(start: string, end: string): string {
  const totalMonths = Math.max(0, monthIndex(end) - monthIndex(start) + 1);
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts: string[] = [];

  if (years > 0) {
    parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  }

  if (months > 0) {
    parts.push(`${months} ${months === 1 ? "mo" : "mos"}`);
  }

  return parts.length > 0 ? parts.join(" ") : "0 mos";
}

const KIND_LABELS: Record<ExperienceKind, string> = {
  "full-time": "Full-time",
  contract: "Contract",
  earlier: "Earlier",
};

export function kindLabel(kind: ExperienceKind): string {
  return KIND_LABELS[kind];
}
