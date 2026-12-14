import { ClubCard } from "@/components/event-card";
import type { Club, EventItem } from "@/domain/types";

/** Rejilla de discotecas con el número de eventos próximos de cada una. */
export function ClubsGrid({ clubs, events }: { clubs: Club[]; events: EventItem[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4">
      {clubs.map((c) => <ClubCard key={c.slug} c={c} upcoming={events.filter((e) => e.club === c.slug).length} />)}
    </div>
  );
}
