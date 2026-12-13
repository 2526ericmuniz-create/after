import Link from "next/link";
import { Section } from "@/components/section";
import { Cover } from "@/components/cover";
import { AgeBadge } from "@/components/ui";
import { cn, fmtEventDate } from "@/lib/utils";
import { routes } from "@/config/site";
import { topEvents } from "@/domain/search";
import type { EventItem } from "@/domain/types";

export function Top10({ events }: { events: EventItem[] }) {
  return (
    <Section id="top" title="Lo más guardado" intro="Las diez fiestas que más gente ha guardado esta semana (popularidad de demostración).">
      <ol className="grid gap-x-10 gap-y-1 lg:grid-cols-2">
        {topEvents(events, 10).map((e, i) => (
          <li key={e.slug} className="group relative flex items-center gap-4 rounded-2xl px-2 py-2.5 transition-colors hover:bg-surface">
            <span className={cn("w-10 shrink-0 text-center font-display text-3xl font-extrabold sm:w-12 sm:text-4xl tabular-nums", i < 3 ? "text-accent" : "text-faint")}>{i + 1}</span>
            <Cover photo={e.photo} hue={e.hue} className="aspect-square w-16 shrink-0 rounded-xl" />
            <span className="min-w-0 flex-1">
              <Link href={routes.event(e.slug)} className="block truncate font-display text-base font-semibold after:absolute after:inset-0 group-hover:text-accent sm:text-lg">{e.title}</Link>
              <span className="block truncate text-sm text-muted">{fmtEventDate(e.starts_at)} · {e.clubData.name}</span>
            </span>
            <AgeBadge age={e.min_age} />
          </li>
        ))}
      </ol>
    </Section>
  );
}
