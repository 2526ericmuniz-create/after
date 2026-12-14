import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LogoMark } from "@/components/logo";

/** Cierre de la portada: una sola acción, ir a la agenda. */
export function Closing({ tonightHref }: { tonightHref: string }) {
  return (
    <section aria-labelledby="cierre-t" className="mt-20 bg-tropical text-tropical-ink sm:mt-28">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-4 py-16 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-5">
          <LogoMark size={64} className="max-sm:hidden" />
          <h2 id="cierre-t" className="font-display text-[1.9rem] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] sm:text-[2.6rem]">
            Empieza por
            <br />
            esta noche
          </h2>
        </div>
        <Link href={tonightHref} className="group inline-flex items-center gap-2 rounded-full bg-night px-7 py-4 text-[15px] font-semibold text-white hover:bg-[#22104f]">
          Abrir la agenda <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}
