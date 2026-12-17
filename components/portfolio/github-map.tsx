"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import type { ContributionDay, GithubActivityData } from "@/lib/github";
import styles from "./github-map.module.css";

const colors = ["#232323", "#24476c", "#246bc0", "#4a7ee9", "#51a2ff"];
const intensity = (count: number) => count === 0 ? 0 : count === 1 ? 1 : count < 4 ? 2 : count < 8 ? 3 : 4;
const dayLabel = (day: ContributionDay) => `${day.count} ${day.count === 1 ? "contribution" : "contributions"} on ${new Date(`${day.date}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}${day.repositories?.length ? `. New repos: ${day.repositories.join(", ")}` : ""}`;

/** Circular activity cells inspired by akoder.xyz/components/github-map. */
export function GithubMap({ activity }: { activity: GithubActivityData }) {
  const rail = useRef<HTMLDivElement>(null);
  const cells = useRef<(HTMLButtonElement | null)[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [active, setActive] = useState(activity.contributions.length - 1);
  const { contributions: days } = activity;
  const { offset, columns, months, total } = useMemo(() => {
    const offset = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
    const columns = Math.ceil((offset + days.length) / 7);
    const months: { label: string; column: number }[] = [];
    days.forEach((day, index) => {
      const date = new Date(`${day.date}T00:00:00Z`);
      if (index === 0 || date.getUTCDate() === 1) {
        const column = Math.floor((index + offset) / 7);
        if (months.length && column - months[months.length - 1].column < 2) months.pop();
        months.push({ label: date.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }), column });
      }
    });
    return { offset, columns, months, total: days.reduce((sum, day) => sum + day.count, 0) };
  }, [days]);

  useEffect(() => { if (rail.current) rail.current.scrollLeft = rail.current.scrollWidth; }, []);

  const navigate = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowRight") next += 7;
    else if (event.key === "ArrowLeft") next -= 7;
    else if (event.key === "ArrowDown") next += 1;
    else if (event.key === "ArrowUp") next -= 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = days.length - 1;
    else if (event.key === "Escape") { setSelected(null); return; }
    else return;
    event.preventDefault();
    next = Math.max(0, Math.min(days.length - 1, next));
    setActive(next);
    cells.current[next]?.focus();
  };

  return (
    <section className={styles.activity} aria-labelledby="github-heading">
      <div className={styles.heading}>
        <h2 id="github-heading">a little, every day</h2>
        <a href="https://github.com/Somilg11" target="_blank" rel="noopener noreferrer">@Somilg11 ↗</a>
      </div>
      <p className={styles.total}>{total.toLocaleString("en-US")} contributions in the displayed period</p>
      <div className={styles.rail} ref={rail} tabIndex={0} aria-label="GitHub activity calendar, scroll to explore earlier months">
        <div className={styles.calendar} style={{ width: columns * 19 }}>
          <div className={styles.months} aria-hidden="true">
            {months.map((month, index) => <span key={index} style={{ left: `${month.column / columns * 100}%` }}>{month.label}</span>)}
          </div>
          <div className={styles.grid} role="group" aria-label="Daily contributions. Use arrow keys to move by day or week, Home and End for the first and last day.">
            {Array.from({ length: offset }, (_, index) => <span key={`pad-${index}`} aria-hidden="true" />)}
            {days.map((day, index) => (
              <button
                key={day.date}
                ref={(element) => { cells.current[index] = element; }}
                type="button"
                tabIndex={active === index ? 0 : -1}
                className={`${styles.day} ${day.repositories?.length ? styles.launch : ""}`}
                style={{ background: colors[intensity(day.count)], color: intensity(day.count) > 1 ? "#06101c" : "#e4efff" }}
                aria-label={dayLabel(day)}
                title={dayLabel(day)}
                onMouseEnter={() => setSelected(index)}
                onMouseLeave={() => setSelected(null)}
                onFocus={() => { setSelected(index); setActive(index); }}
                onBlur={() => setSelected(null)}
                onClick={() => { setSelected(index); setActive(index); }}
                onKeyDown={(event) => navigate(event, index)}
              >
                {day.repositories?.length ? <span aria-hidden="true">✳</span> : day.count > 0 ? day.count : ""}
              </button>
            ))}
            {Array.from({ length: columns * 7 - offset - days.length }, (_, index) => <span key={`future-${index}`} className={styles.future} aria-hidden="true" />)}
          </div>
        </div>
      </div>
      <div className={styles.detail} aria-live="polite">{selected === null ? `Through ${activity.updatedAt} · public GitHub activity` : dayLabel(days[selected])}</div>
      <div className={styles.legend} aria-label="Contribution intensity from less to more">
        <span>Less</span>{colors.map((color) => <i key={color} style={{ background: color }} />)}<span>More</span>
        <span className={styles.repoLegend}><b aria-hidden="true">✳</b> New repo</span>
      </div>
    </section>
  );
}
