import Link from "next/link";
import { Section } from "@/components/section";
import { cn, fmtTime } from "@/lib/utils";
import { routes } from "@/config/site";
import { nightYmd, upcomingNights } from "@/domain/night";
import type { EventItem } from "@/domain/types";

/**
 * Los próximos 7 días de un vistazo: cuántos eventos hay cada noche y los dos primeros.
 * Sustituye la lista larga de la portada; el detalle completo vive en la agenda.
 */
export function Week({ events, now }: { events: EventItem[]; now: Date }) {
  const nights = upcomingNights(now, 7).map((n) => ({
    ...n,
    list: events.filter((e) => nightYmd(e.starts_at) === n.ymd),
  }));

  return (
    <Section id="semana" close title="Esta semana" intro="Cada noche de los próximos siete días. Toca un día para ver toda su agenda." more={{ href: routes.agenda(), label: "Abrir la agenda" }}>
      <ol className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 lg:grid-cols-7">
        {nights.map((n, k) => {
          const empty = n.list.length === 0;
          return (
            <li key={n.ymd} className="w-[42vw] shrink-0 snap-start sm:w-auto">
              <Link
                href={routes.agenda({ dia: n.ymd })}
                className={cn(
                  "flex h-full flex-col rounded-2xl border p-4 transition-colors",
                  k === 0 ? "border-night bg-night text-white hover:bg-[#22104f]" : "border-line bg-bg hover:border-accent",
                  empty && "opacity-60",
                )}
              >
                <span className={cn("text-[13px] font-semibold uppercase tracking-wide", k === 0 ? "text-tropical" : "text-muted")}>{n.wd}</span>
                <span className="mt-1 flex items-baseline justify-between gap-2">
                  <span className="font-display text-3xl font-extrabold tabular-nums">{n.day}</span>
                  <span className={cn("font-mono text-[12px]", k === 0 ? "text-white/70" : "text-muted")}>
                    {n.list.length} {n.list.length === 1 ? "evento" : "eventos"}
                  </span>
                </span>
                <ul className={cn("mt-4 space-y-2 border-t pt-3 text-[13.5px] leading-snug", k === 0 ? "border-white/15" : "border-line")}>
                  {empty && <li className={k === 0 ? "text-white/70" : "text-muted"}>Sin eventos todavía</li>}
                  {n.list.slice(0, 2).map((e) => (
                    <li key={e.slug} className="flex gap-2">
                      <span className={cn("shrink-0 font-mono text-[12px] leading-[1.45]", k === 0 ? "text-white/60" : "text-faint")}>{fmtTime(e.starts_at)}</span>
                      <span className="line-clamp-2 font-medium">{e.title}</span>
                    </li>
                  ))}
                  {n.list.length > 2 && <li className={cn("text-[12.5px] font-semibold", k === 0 ? "text-tropical" : "text-accent")}>+{n.list.length - 2} más</li>}
                </ul>
              </Link>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
