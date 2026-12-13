"use client";

import { PageShell, Section } from "@/components/section";
import { routes } from "@/config/site";
import { useCategories, useClubs, useNow, useUpcomingEvents } from "@/data/hooks";
import { Hero } from "./hero";
import { Ticker } from "./ticker";
import { Tonight } from "@/features/tonight/tonight";
import { Top10 } from "@/features/top/top10";
import { Styles } from "@/features/styles/styles";
import { ClubsGrid } from "@/features/clubs/clubs-grid";
import { Guide } from "@/features/guide/guide";
import { Faq } from "@/features/faq/faq";
import { Week } from "@/features/week/week";

/**
 * Portada. Orden de lectura: esta noche → esta semana → buscar por estilo o barrio → lo más guardado →
 * discotecas → guía → preguntas. Cada bloque enlaza a su página completa.
 */
export function HomeView() {
  const now = useNow();
  const events = useUpcomingEvents(now);
  const categories = useCategories();
  const clubs = useClubs();

  return (
    <>
      <Hero events={events} now={now} categories={categories} clubCount={clubs.length} />
      <Ticker events={events} />
      <PageShell>
        <Tonight events={events} now={now} />
        <Week events={events} now={now} />
        <Styles events={events} categories={categories} clubs={clubs} />
        <Top10 events={events} />
        <Section id="discotecas" title="Discotecas" intro="Ambiente, acceso y próximas fechas de cada club." more={{ href: routes.clubs(), label: "Ver todas" }}>
          <ClubsGrid clubs={clubs.slice(0, 4)} events={events} />
        </Section>
      </PageShell>
      <Guide />
      <PageShell>
        <Faq />
      </PageShell>
    </>
  );
}
