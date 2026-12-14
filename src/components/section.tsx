import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Bloque con título. En la portada es una sección (h2); como página propia (`page`) el título es h1.
 */
export function Section({
  id, title, intro, children, page, more, className, close, tone = "light", flush,
}: {
  id?: string; n?: string; title: string; intro?: string; children: React.ReactNode; page?: boolean;
  /** Enlace "ver todo" a la página completa. */
  more?: { href: string; label: string };
  className?: string;
  /** Sección que continúa la anterior: menos espacio encima para agruparlas. */
  close?: boolean;
  /** Color del fondo donde va la sección: ajusta la entradilla y el enlace. */
  tone?: "light" | "dark";
  /** Sin margen superior (cuando va dentro de una franja <Band>). */
  flush?: boolean;
}) {
  const H = page ? "h1" : "h2";
  return (
    <section id={id} aria-labelledby={id ? `${id}-t` : undefined} className={cn(page ? "pt-8 sm:pt-12" : cn("scroll-mt-24", flush ? "" : close ? "mt-14 sm:mt-16" : "mt-20 sm:mt-28"), className)}>
      <header className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <div className="min-w-0">
          <H id={id ? `${id}-t` : undefined} className={cn("font-display", page ? "text-4xl sm:text-5xl" : "text-[1.9rem] sm:text-[2.5rem]")}>{title}</H>
          {intro && <p className={cn("mt-3 max-w-2xl text-[16px] leading-relaxed", tone === "dark" ? "text-white/75" : "text-muted")}>{intro}</p>}
        </div>
        {more && (
          <Link href={more.href} className={cn("group inline-flex items-center gap-1.5 text-sm font-semibold", tone === "dark" ? "text-tropical hover:text-white" : "text-accent hover:text-accent-hover")}>
            {more.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </header>
      {children}
    </section>
  );
}

/** Contenedor de página con el ancho y los márgenes comunes. */
export function PageShell({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto max-w-7xl px-4 pb-24 sm:px-6", className)}>{children}</div>;
}

/**
 * Franja de color a todo el ancho (los «capítulos» de la portada). Cada capítulo tiene su color;
 * el contenido mantiene el ancho y los márgenes de la página.
 */
export function Band({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <div id={id} className={cn("py-20 sm:py-24", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">{children}</div>
    </div>
  );
}
