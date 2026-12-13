import Link from "next/link";
import { useId } from "react";
import { cn } from "@/lib/utils";

/** Estrella de cuatro puntas con lados cóncavos (cx, cy = centro; r = radio exterior). */
function starPath(cx: number, cy: number, r: number, k = 0.16) {
  const i = r * k;
  return `M${cx},${cy - r} C${cx + i},${cy - i} ${cx + i},${cy - i} ${cx + r},${cy} C${cx + i},${cy + i} ${cx + i},${cy + i} ${cx},${cy + r} C${cx - i},${cy + i} ${cx - i},${cy + i} ${cx - r},${cy} C${cx - i},${cy - i} ${cx - i},${cy - i} ${cx},${cy - r}Z`;
}

/**
 * Símbolo de AFTER: una «A» en forma de cima, sin travesaño, que nace del borde inferior
 * (como un haz de luz de escenario), con la estrella menta en lugar del travesaño, sobre cielo de noche.
 * Por debajo de 40 px se usa la versión simplificada (sin estrellas pequeñas ni brillo).
 */
export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, "");
  const small = size < 40;
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden className={cn("shrink-0", className)}>
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#160E33" />
          <stop offset="0.6" stopColor="#3F178F" />
          <stop offset="1" stopColor="#6D28D9" />
        </linearGradient>
        <radialGradient id={`${id}g`}>
          <stop offset="0" stopColor="#12D18E" stopOpacity="0.38" />
          <stop offset="1" stopColor="#12D18E" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${id}c`}>
          <rect width="512" height="512" rx="118" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <rect width="512" height="512" fill={`url(#${id}b)`} />
        {!small && (
          <>
            <path d={starPath(112, 118, 16)} fill="#C9B6FF" opacity="0.75" />
            <path d={starPath(404, 176, 11)} fill="#C9B6FF" opacity="0.55" />
            <circle cx="256" cy="352" r="150" fill={`url(#${id}g)`} />
          </>
        )}
        <path
          d={small ? "M108,560 L256,118 L404,560" : "M112,560 L256,112 L400,560"}
          fill="none"
          stroke="#fff"
          strokeWidth={small ? 96 : 84}
          strokeLinejoin="round"
        />
      </g>
      <path d={starPath(256, 352, small ? 70 : 58)} fill="#12D18E" />
    </svg>
  );
}

/** Palabra AFTER: la «A» es la misma cima del símbolo, con la estrella como travesaño. */
export function Wordmark({ className, height = 18 }: { className?: string; height?: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="226 40 1020 180" height={height} className={cn("w-auto", className)} aria-hidden>
      <clipPath id={`${id}w`}>
        <rect x="0" y="0" width="2000" height="200" />
      </clipPath>
      <path d="M246,236 L326,62 L406,236" clipPath={`url(#${id}w)`} fill="none" stroke="currentColor" strokeWidth="50" strokeLinejoin="round" />
      <path d={starPath(326, 170, 24)} fill="#12D18E" />
      <text x="428" y="200" fontFamily="var(--font-unbounded), sans-serif" fontWeight="800" fontSize="196" style={{ letterSpacing: "10px" }} fill="currentColor">
        FTER
      </text>
    </svg>
  );
}

export function Logo({ className, href = "/", size = "md" }: { className?: string; href?: string; size?: "md" | "lg" }) {
  const lg = size === "lg";
  return (
    <Link href={href} className={cn("inline-flex items-center gap-2.5 text-text", className)} aria-label="AFTER, inicio">
      <LogoMark size={lg ? 44 : 34} />
      <span className="flex flex-col leading-none">
        <Wordmark height={lg ? 26 : 19} />
        <span className={cn("mt-[5px] font-display font-semibold uppercase text-accent", lg ? "text-[9.5px] tracking-[0.42em]" : "text-[7.5px] tracking-[0.4em]")}>Barcelona · Nights</span>
      </span>
    </Link>
  );
}
