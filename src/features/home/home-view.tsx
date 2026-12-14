"use client";

import { Band, PageShell, Section } from "@/components/section";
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
import { Closing } from "./closing";

/**
 * Portada en «capítulos de color» (misma arquitectura que la web de ORIVEXY Verify, con el tema de AFTER):
 * titular partido por el horizonte → esta noche (menta) → esta semana (interactiva) → encuentra tu plan (morado) →
 * lo más guardado → discotecas → antes de salir (noche) → preguntas → cierre (menta).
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
      <Band className="bg-[#E4F9F0]">
        <Tonight events={events} now={now} flush />
      </Band>
      <PageShell>
        <Week events={events} now={now} />
      </PageShell>
      <Band className="mt-20 bg-accent text-white sm:mt-28">
        <Styles events={events} categories={categories} clubs={clubs} dark />
      </Band>
      <PageShell className="pb-0">
        <Top10 events={events} />
        <Section id="discotecas" title="Discotecas" intro="Ambiente, acceso y próximas fechas de cada club." more={{ href: routes.clubs(), label: "Ver todas" }}>
          <ClubsGrid clubs={clubs.slice(0, 4)} events={events} />
        </Section>
      </PageShell>
      <Guide />
      <PageShell className="pb-0">
        <Faq />
      </PageShell>
      <Closing tonightHref={routes.agenda()} />
    </>
  );
}
