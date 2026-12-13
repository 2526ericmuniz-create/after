import Link from "next/link";
import { MapPin } from "lucide-react";
import { Section } from "@/components/section";
import { Cover } from "@/components/cover";
import { routes } from "@/config/site";
import type { Category, Club, EventItem } from "@/domain/types";

/** Dos formas de buscar plan: por lo que quieres escuchar y por dónde quieres estar. */
export function Styles({ events, categories, clubs }: { events: EventItem[]; categories: Category[]; clubs: Club[] }) {
  const districts = [...new Set(clubs.map((c) => c.district))]
    .map((d) => ({ d, n: events.filter((e) => e.clubData.district === d).length }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n);

  return (
    <Section id="estilos" title="Encuentra tu plan" intro="Por lo que quieres escuchar o por dónde quieres estar.">
      <div className="grid gap-10 lg:grid-cols-[1fr_17rem] lg:gap-12">
        <div>
          <h3 className="mb-4 text-[13px] font-semibold uppercase tracking-wide text-muted">Por estilo</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {categories.map((c) => {
              const count = events.filter((e) => e.category === c.slug).length;
              return (
                <Link key={c.slug} href={routes.agenda({ estilo: c.slug })} className="group relative block">
                  <Cover photo={c.photo} hue={c.hue} className="aspect-[4/3] rounded-2xl">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#160e33]/85 via-[#160e33]/30 to-transparent transition-opacity group-hover:opacity-80" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5">
                      <span className="min-w-0 truncate font-display text-[15px] font-bold text-white sm:text-xl">{c.name}</span>
                      <span className="shrink-0 rounded-full bg-tropical px-2 py-0.5 font-mono text-[11px] font-medium text-tropical-ink">{count}</span>
                    </div>
                  </Cover>
                </Link>
              );
            })}
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-[13px] font-semibold uppercase tracking-wide text-muted">Por barrio</h3>
          <ul className="divide-y divide-line border-y border-line">
            {districts.map(({ d, n }) => (
              <li key={d}>
                <Link href={routes.agenda({ zona: d })} className="group flex items-center gap-3 py-3 text-[15px] hover:text-accent">
                  <MapPin className="h-4 w-4 shrink-0 text-tropical-text" aria-hidden />
                  <span className="flex-1 font-medium">{d}</span>
                  <span className="font-mono text-[12px] text-muted group-hover:text-accent">{n}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
