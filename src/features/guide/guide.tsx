import { IdCard, Users, Bus, ShieldAlert, HeartPulse, Phone } from "lucide-react";

const TIPS = [
  { icon: IdCard, t: "Lleva tu documento", d: "DNI, NIE o pasaporte original. Sin documento, la mayoría de locales no te dejarán entrar." },
  { icon: Users, t: "Respeta la edad", d: "Cada evento indica su edad mínima. En las sesiones +16 no se sirve alcohol a menores de 18." },
  { icon: Bus, t: "Planifica la vuelta", d: "Mira antes los horarios del transporte nocturno en la web oficial de TMB o reserva un taxi." },
  { icon: ShieldAlert, t: "Noche sin agresiones", d: "Si sufres o ves una agresión, avisa al personal del local o llama al 112." },
  { icon: HeartPulse, t: "Cuídate y cuida", d: "Bebe agua, haz pausas y no conduzcas si has bebido. No dejes sola a nadie de tu grupo." },
];

/** Guía para salir: franja de noche a todo el ancho, con el 112 destacado. */
export function Guide() {
  return (
    <section id="guia" aria-labelledby="guia-t" className="mt-24 scroll-mt-24 bg-night text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
        <div className="flex flex-col">
          <h2 id="guia-t" className="font-display text-[1.9rem] sm:text-[2.5rem]">Antes de salir</h2>
          <p className="mt-4 max-w-sm text-[16px] leading-relaxed text-white/70">Lo básico para salir bien y volver mejor.</p>
          <a
            href="tel:112"
            className="mt-10 inline-flex w-fit items-center gap-4 rounded-2xl bg-tropical px-5 py-4 text-tropical-ink transition-colors hover:bg-tropical-hover lg:mt-auto"
          >
            <Phone className="h-6 w-6" aria-hidden />
            <span className="flex flex-col leading-tight">
              <span className="font-display text-2xl font-extrabold">112</span>
              <span className="text-[13px] font-medium">Emergencias · gratuito, 24 h, en toda España</span>
            </span>
          </a>
        </div>
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {TIPS.map(({ icon: Icon, t, d }) => (
            <li key={t} className="grid grid-cols-[2.25rem_1fr] gap-x-4 py-5 sm:grid-cols-[2.25rem_13rem_1fr] sm:items-baseline">
              <Icon className="h-5 w-5 translate-y-0.5 text-tropical" aria-hidden />
              <h3 className="font-display text-[1.05rem] font-semibold">{t}</h3>
              <p className="col-start-2 mt-1 text-[15px] leading-relaxed text-white/70 sm:col-start-3 sm:mt-0">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
