"use client";
import { useState } from "react";
import type { Match, Status } from "@/lib/types";
import MatchCard from "./MatchCard";

const TABS: [Status, string][] = [["live", "En direct"], ["finished", "Terminés"], ["upcoming", "À venir"]];

export default function LiveBoard({ matches, demo }: { matches: Match[]; demo: boolean }) {
  const [tab, setTab] = useState<Status>("live");
  const shown = matches.filter((m) => m.status === tab);
  return (
    <>
      <nav className="sticky top-0 flex border-b border-[#E2E2E6] bg-white">
        {TABS.map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} aria-pressed={tab === id}
            className={`h-12 flex-1 border-b-[3px] font-semibold ${tab === id ? "border-[#EB2A2D]" : "border-transparent text-[#5E5E66]"}`}>
            {label}{id === "live" && ` · ${matches.filter((m) => m.status === "live").length}`}
          </button>
        ))}
      </nav>
      {demo && <p className="bg-[#FFF1C2] py-1 text-center text-sm font-semibold">Données de démonstration, matchs fictifs</p>}
      <main className="space-y-2 px-3 pt-1">
        {shown.length === 0 && <p className="py-8 text-center">Aucun match dans cet onglet.</p>}
        {shown.map((m) => (
          <section key={m.id}>
            <h2 className="px-1 py-2 text-sm font-bold">{m.league}</h2>
            <MatchCard m={m} />
          </section>
        ))}
      </main>
    </>
  );
}
