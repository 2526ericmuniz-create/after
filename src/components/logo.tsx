import Link from "next/link";
import { useId } from "react";
import { cn } from "@/lib/utils";

/* Trazos del logotipo (League Gothic, licencia OFL). Se generan en PLA_EMPRESA_AFTER/logo.py. */
const WORD = "M35 1470 257 0H521L743 1470H533L493 1170H285L245 1470ZM315 942H463L401 448L395 370H383L377 448ZM904 1470V0H1418V222H1120V608H1320V830H1120V1470ZM1696 1470V222H1492V0H2116V222H1912V1470ZM2262 1470V0H2756V222H2478V618H2678V834H2478V1248H2756V1470ZM2962 1470V0H3178Q3372 0 3464 108Q3556 215 3556 424Q3556 548 3512 638Q3469 729 3407 771L3554 1470H3338L3216 850H3178V1470ZM3178 650Q3238 650 3273 624Q3308 597 3323 548Q3338 499 3338 432Q3338 327 3304 270Q3269 214 3178 214Z";
const LETTER_A = "M35 1470 257 0H521L743 1470H533L493 1170H285L245 1470ZM315 942H463L401 448L395 370H383L377 448Z";

/** Icono de AFTER: la «A» de cartel. A partir de 48 px lleva el corte de la medianoche. */
export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, "");
  const cut = size >= 48;
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden className={cn("shrink-0", className)}>
      <rect width="512" height="512" rx="96" fill="#12D18E" />
      {cut ? (
        <g transform="translate(125.2,36) scale(0.2993)" fill="#160E33">
          <clipPath id={`${id}t`}><path d="M-400,-200H1178V900L-400,1010Z" /></clipPath>
          <clipPath id={`${id}b`}><path d="M-400,1072L1178,962V1670H-400Z" /></clipPath>
          <path d={LETTER_A} clipPath={`url(#${id}t)`} />
          <g transform="translate(96,0)"><path d={LETTER_A} clipPath={`url(#${id}b)`} /></g>
        </g>
      ) : (
        <path d={LETTER_A} fill="#160E33" transform="translate(139.6,36) scale(0.2993)" />
      )}
    </svg>
  );
}

/** Palabra AFTER cortada por la línea de medianoche: lo de abajo se desplaza y cambia de color. */
export function Wordmark({ className, height = 18, dark }: { className?: string; height?: number; /** Sobre fondo oscuro. */ dark?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="-10 -10 3694 1490" height={height} className={cn("w-auto", className)} aria-hidden>
      <clipPath id={`${id}t`}><path d="M-400,-200H3996V880L-400,1000Z" /></clipPath>
      <clipPath id={`${id}b`}><path d="M-400,1040L3996,920V1670H-400Z" /></clipPath>
      <path d={WORD} clipPath={`url(#${id}t)`} fill={dark ? "#FFFFFF" : "#160E33"} />
      <g transform="translate(78,0)"><path d={WORD} clipPath={`url(#${id}b)`} fill={dark ? "#12D18E" : "#6D28D9"} /></g>
    </svg>
  );
}

export function Logo({ className, href = "/", size = "md" }: { className?: string; href?: string; size?: "md" | "lg" }) {
  return (
    <Link href={href} className={cn("inline-flex items-center", className)} aria-label="AFTER, inicio">
      <Wordmark height={size === "lg" ? 46 : 34} />
    </Link>
  );
}
