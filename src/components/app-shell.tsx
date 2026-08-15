"use client";

import * as React from "react";
import { PrismaHero } from "@/components/ui/prisma-hero";
import EsgaiPortal from "@/components/esgai-portal";

const NAV_TO_SECTION: Record<string, string> = {
  Decision: "decision",
  Architecture: "arch",
  "Knowledge graph": "kg",
  "Cross-border": "xb",
  "Enter portal": "decision",
};

/**
 * Landing uses PrismaHero as the cinematic shell.
 * After CTA / nav, the feasibility portal opens over a subdued video backdrop.
 */
export default function AppShell() {
  const [view, setView] = React.useState<"hero" | "portal">("hero");
  const [portalSection, setPortalSection] = React.useState("decision");

  const enterPortal = React.useCallback((section = "decision") => {
    setPortalSection(section);
    setView("portal");
  }, []);

  if (view === "hero") {
    return (
      <div className="min-h-dvh bg-black p-2 sm:p-3 md:p-4">
        <PrismaHero
          title="ESGAI"
          onCtaClick={() => enterPortal("decision")}
          onNavClick={(item) => {
            const section = NAV_TO_SECTION[item] ?? "decision";
            enterPortal(section);
          }}
        />
      </div>
    );
  }

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#16110c]">
      {/* Persistent cinematic background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full object-cover opacity-35"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
      />
      <div className="noise-overlay pointer-events-none absolute inset-0 opacity-50 mix-blend-overlay" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/65" />

      <div className="relative z-10 flex h-full flex-col p-2 sm:p-3">
        <div className="mb-2 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/60 px-4 py-2.5 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setView("hero")}
            className="text-xs font-medium tracking-wide transition-colors hover:opacity-100 sm:text-sm"
            style={{ color: "rgba(225, 224, 204, 0.9)" }}
          >
            ← ESGAI
          </button>
          <p
            className="text-[10px] uppercase tracking-[0.18em] sm:text-xs"
            style={{ color: "rgba(196, 165, 116, 0.9)" }}
          >
            Term claims · Conditional GO
          </p>
        </div>

        <div className="min-h-0 flex-1 overflow-hidden rounded-2xl border border-[#c4a574]/20 bg-[#f3efe4]/95 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-md md:rounded-[1.5rem]">
          <EsgaiPortal initialSection={portalSection} />
        </div>
      </div>
    </div>
  );
}
