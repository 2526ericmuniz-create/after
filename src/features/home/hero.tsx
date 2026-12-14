"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { Cover } from "@/components/cover";
import { AgeBadge, DemoBadge } from "@/components/ui";
import { EventFavoriteButton } from "@/components/interactive";
import { fmtDate, fmtEventDate, fmtTime } from "@/lib/utils";
import { routes } from "@/config/site";
import { nextWeekendNight, nightYmd } from "@/domain/night";
import type { Category, EventItem } from "@/domain/types";

/**
 * Portada. El titular queda partido por la línea del horizonte: arriba el día (claro), abajo la noche.
 * Son dos copias del h1 recortadas con clip-path; la segunda es decorativa (aria-hidden).
 */
export function Hero({ events, now, categories, clubCount }: { events: EventItem[]; now: Date; categories: Category[]; clubCount: number }) {
  const router = useRouter();
  const featured = events.filter((e) => e.featured).slice(0, 6);
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const e = featured[i % Math.max(1, featured.length)];
  const week = events.filter((x) => x.starts_at.getTime() < now.getTime() + 7 * 86400_000).length;
  const tonightYmd = nightYmd(now);
  const tonight = events.filter((x) => nightYmd(x.starts_at) === tonightYmd).length;
  const weekend = nextWeekendNight(now);
  const headline = (
    <>
      Qué hay
      <br />
      esta noche
    </>
  );
  const h1 = "font-display text-center text-[clamp(2.5rem,8.2vw,6rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.03em]";

  return (
    <section id="inicio" aria-labelledby="hero-t" className="relative overflow-hidden">
      <div className="bg-surface pt-10 sm:pt-14">
        <p className="mx-auto flex w-fit items-center gap-2 rounded-full border border-line bg-bg px-3 py-1 text-[13px] text-muted">
          <span className="h-2 w-2 rounded-full bg-tropical" />
          Barcelona · <span className="font-medium text-text first-letter:uppercase">{fmtDate(now, { weekday: "long", day: "numeric", month: "long" })}</span>
        </p>
      </div>

      {/* Línea del horizonte: el fondo cambia justo en el centro del titular */}
      <div className="bg-[linear-gradient(180deg,var(--surface)_50%,#160E33_50%)]">
        <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
          <h1 id="hero-t" className={`${h1} text-night [clip-path:inset(0_0_50%_0)]`}>{headline}</h1>
          <p aria-hidden className={`${h1} absolute inset-x-4 top-6 text-white [clip-path:inset(50%_0_0_0)] sm:inset-x-6 sm:top-8`}>{headline}</p>
        </div>
      </div>

      <div className="relative bg-[linear-gradient(180deg,#160E33_0%,#22104F_55%,#3F178F_100%)] text-white">
        <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none">
          {[[8, 14, 1.6], [22, 70, 1.1], [41, 9, 1.2], [57, 28, 0.9], [88, 12, 1.5], [94, 62, 1], [70, 86, 1.2]].map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={`${x}%`} cy={`${y}%`} r={r} fill="#C9B6FF" opacity="0.55" />
          ))}
        </svg>
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div className="flex flex-col lg:pt-6">
            <p className="max-w-md text-[17px] leading-relaxed text-white/80">
              La agenda de las discotecas de Barcelona, noche a noche. Con la edad mínima de cada fiesta siempre a la vista.
            </p>

            <form
              role="search"
              className="mt-8 flex max-w-xl items-center gap-2 rounded-full bg-white p-1.5 text-text shadow-lg shadow-black/20 focus-within:ring-4 focus-within:ring-tropical/40"
              onSubmit={(ev) => {
                ev.preventDefault();
                router.push(routes.agenda({ q: text.trim() }));
              }}
            >
              <label className="relative flex-1">
                <span className="sr-only">Buscar eventos, discotecas, artistas o barrios</span>
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
                <input value={text} onChange={(x) => setText(x.target.value)} placeholder="Techno, Gràcia, Nébula…" className="h-11 w-full bg-transparent pl-10 pr-3 text-[15px] outline-none placeholder:text-faint" type="search" />
              </label>
              <button type="submit" className="h-11 rounded-full bg-accent px-6 text-[14px] font-semibold text-on-accent hover:bg-accent-hover">Buscar</button>
            </form>

            <ul className="mt-5 flex flex-wrap gap-2 text-[13px]">
              <li>
                <Link href={routes.agenda({ dia: tonightYmd })} className="inline-flex rounded-full bg-tropical px-3.5 py-1.5 font-semibold text-tropical-ink hover:bg-tropical-hover">
                  Esta noche · {tonight}
                </Link>
              </li>
              {weekend && (
                <li><Link href={routes.agenda({ dia: weekend })} className="inline-flex rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 font-medium text-white hover:border-tropical hover:text-tropical">Este finde</Link></li>
              )}
              {categories.slice(0, 5).map((c) => (
                <li key={c.slug}>
                  <Link href={routes.agenda({ estilo: c.slug })} className="inline-flex rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 font-medium text-white hover:border-tropical hover:text-tropical">{c.name}</Link>
                </li>
              ))}
            </ul>

            <dl className="mt-auto flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-6 font-mono text-[12.5px] text-white/60 max-lg:mt-10">
              {[
                [week, "eventos en 7 días"],
                [clubCount, "discotecas"],
                ["7/7", "noches a la semana"],
              ].map(([v, k]) => (
                <div key={k} className="flex items-baseline gap-1.5">
                  <dd className="text-[15px] font-medium text-tropical">{v}</dd>
                  <dt>{k}</dt>
                </div>
              ))}
            </dl>
          </div>

          {e && (
            <figure className="relative">
              <Link href={routes.event(e.slug)} className="group block">
                <Cover photo={e.photo} hue={e.hue} priority alt="" className="aspect-[5/4] rounded-3xl shadow-2xl shadow-black/40 ring-1 ring-white/10">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/0" />
                  <div className="absolute left-4 top-4 flex gap-1.5">
                    <span className="rounded-full bg-tropical px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-tropical-ink">Destacado</span>
                    <AgeBadge age={e.min_age} />
                    {e.is_demo && <DemoBadge />}
                  </div>
                  <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="font-mono text-[13px] text-tropical">{fmtEventDate(e.starts_at)} · {fmtTime(e.starts_at)}</p>
                    <p className="mt-1 font-display text-3xl font-extrabold sm:text-4xl">{e.title}</p>
                    <p className="mt-1 text-sm text-white/80">{e.clubData.name} · {e.clubData.district} · {e.categoryData.name}</p>
                  </figcaption>
                </Cover>
              </Link>
              <div className="absolute right-4 top-4"><EventFavoriteButton slug={e.slug} kind="saved" compact /></div>
              {featured.length > 1 && (
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex gap-1.5" aria-hidden>
                    {featured.map((f, k) => <span key={f.slug} className={`h-1.5 rounded-full transition-all ${k === i ? "w-6 bg-tropical" : "w-1.5 bg-white/25"}`} />)}
                  </div>
                  <div className="flex gap-2">
                    <button type="button" aria-label="Destacado anterior" onClick={() => setI((x) => (x - 1 + featured.length) % featured.length)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white hover:border-tropical hover:text-tropical">
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button type="button" aria-label="Destacado siguiente" onClick={() => setI((x) => (x + 1) % featured.length)} className="flex h-10 w-10 items-center justify-center rounded-full bg-tropical text-tropical-ink hover:bg-tropical-hover">
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}
