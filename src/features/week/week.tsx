"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/section";
import { AgendaRow } from "@/components/event-card";
import { EmptyState } from "@/components/ui";
import { cn, fmtDate } from "@/lib/utils";
import { routes } from "@/config/site";
import { nightYmd, upcomingNights } from "@/domain/night";
import type { EventItem } from "@/domain/types";

/**
 * Los próximos 7 días: eliges una noche en el selector y al lado aparece su agenda.
 * Es el capítulo interactivo de la portada; la agenda completa sigue en /agenda.
 */
export function Week({ events, now }: { events: EventItem[]; now: Date }) {
  const nights = upcomingNights(now, 7).map((n) => ({ ...n, list: events.filter((e) => nightYmd(e.starts_at) === n.ymd) }));
  const [sel, setSel] = useState(0);
  const night = nights[sel];
  const label = night.list[0] ? fmtDate(night.list[0].starts_at, { weekday: "long", day: "numeric", month: "long" }) : null;

  return (
    <Section id="semana" title="Esta semana" intro="Elige una noche y mira qué hay. La agenda completa tiene más filtros.">
      <div className="grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-12">
        <div role="tablist" aria-label="Noches de la semana" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-y lg:border-line lg:px-0">
          {nights.map((n, k) => {
            const on = k === sel;
            return (
              <button
                key={n.ymd}
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls="semana-panel"
                onClick={() => setSel(k)}
                className={cn(
                  "flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-left transition-colors lg:rounded-none lg:border-b lg:border-line lg:px-3 lg:last:border-b-0",
                  on ? "bg-night text-white lg:rounded-xl" : "bg-surface hover:bg-surface-2 lg:bg-transparent",
                )}
              >
                <span className={cn("w-11 text-[13px] font-semibold uppercase tracking-wide", on ? "text-tropical" : "text-muted")}>{n.wd}</span>
                <span className="font-display text-2xl font-extrabold tabular-nums">{n.day}</span>
                <span className={cn("ml-auto font-mono text-[12px] max-lg:hidden", on ? "text-white/70" : "text-muted")}>
                  {n.list.length} {n.list.length === 1 ? "evento" : "eventos"}
                </span>
                {/* Indicador de cantidad en móvil */}
                <span className={cn("rounded-full px-1.5 font-mono text-[11px] lg:hidden", on ? "bg-tropical text-tropical-ink" : "bg-bg text-muted")}>{n.list.length}</span>
              </button>
            );
          })}
        </div>

        <div id="semana-panel" role="tabpanel" aria-live="polite" className="min-w-0">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-3">
            <p className="font-display text-lg first-letter:uppercase sm:text-2xl">{label ?? "Sin eventos esta noche"}</p>
            <Link href={routes.agenda({ dia: night.ymd })} className="group inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover">
              Abrir en la agenda <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          {night.list.length ? (
            <ul>{night.list.slice(0, 6).map((e) => <AgendaRow key={e.slug} e={e} now={now} />)}</ul>
          ) : (
            <EmptyState title="Todavía no hay fiestas publicadas" text="Elige otra noche o mira la agenda completa." />
          )}
        </div>
      </div>
    </Section>
  );
}
