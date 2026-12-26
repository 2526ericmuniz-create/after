import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { JetBrains_Mono, Libre_Franklin } from "next/font/google";
import localFont from "next/font/local";
import { BottomNav, TopNav } from "@/components/nav";
import { Wordmark } from "@/components/logo";
import { SITE, routes } from "@/config/site";
import "./globals.css";

const franklin = Libre_Franklin({ variable: "--font-franklin", subsets: ["latin", "latin-ext"], display: "swap" });
// League Gothic es muy estrecha: size-adjust la iguala en tamaño con el resto de la escala.
const gothic = localFont({ src: "./fonts/league-gothic.woff2", variable: "--font-gothic", display: "swap", declarations: [{ prop: "size-adjust", value: "128%" }] });
const mono = JetBrains_Mono({ variable: "--font-mono-jb", subsets: ["latin"], weight: ["400", "500"], display: "swap" });

export const metadata: Metadata = {
  title: { default: `${SITE.name} — Discotecas y eventos en ${SITE.city}`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: { type: "website", locale: "es_ES", siteName: SITE.name },
};

export const viewport: Viewport = { themeColor: "#160E33", width: "device-width", initialScale: 1, viewportFit: "cover" };

const FOOTER_LINKS: [string, string][] = [
  [routes.agenda(), "Agenda"],
  [routes.clubs(), "Discotecas"],
  [routes.map(), "Mapa"],
  [routes.plans(), "Mis planes"],
  [`${routes.home()}#faq`, "Preguntas"],
  [routes.legal(), "Privacidad"],
  [routes.legal("fotos"), "Créditos de fotos"],
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${franklin.variable} ${gothic.variable} ${mono.variable} h-full antialiased`}>
      <body className="min-h-full">
        <div className="flex min-h-dvh flex-col">
          <p className="bg-accent px-4 py-1.5 text-center text-[12px] font-medium text-on-accent">
            Demo · discotecas, eventos y precios ficticios · fotos ilustrativas
          </p>
          <TopNav />
          <main className="flex-1 pb-28 lg:pb-0">{children}</main>
          <footer className="bg-night text-white">
            <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-10 pt-16 sm:px-6 md:grid-cols-[1fr_auto]">
              <div className="space-y-4">
                <Wordmark height={84} dark />
                <p className="max-w-sm text-[15px] leading-relaxed text-white/65">La agenda de la noche de {SITE.city}. Versión de demostración: los locales y eventos no son reales.</p>
              </div>
              <nav className="grid grid-cols-2 gap-x-12 gap-y-2.5 text-[15px] text-white/70" aria-label="Pie de página">
                {FOOTER_LINKS.map(([href, label]) => (
                  <Link key={href} href={href} className="hover:text-tropical">{label}</Link>
                ))}
              </nav>
            </div>
            <p className="mx-auto max-w-7xl border-t border-white/10 px-4 py-5 text-[13px] text-white/50 sm:px-6">© 2026 AFTER · {SITE.city} · Proyecto del Institut TIC de Barcelona</p>
          </footer>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
