// DONNÉES FICTIVES au format API-Football. Aucune équipe ni aucun résultat réel.
import type { RawFixture } from "./api-football";

type Ev = [minute: number, side: 0 | 1, player: string, assist?: string | null, detail?: string];
function fx(id: number, lid: number, league: string, short: string, elapsed: number | null, home: string, away: string, score: [number, number] | null, ev: Ev[] = []): RawFixture {
  return {
    fixture: { id, date: "2026-12-13T20:00:00Z", status: { short, elapsed } },
    league: { id: lid, name: league },
    teams: { home: { id: id * 10, name: home }, away: { id: id * 10 + 1, name: away } },
    goals: { home: score?.[0] ?? null, away: score?.[1] ?? null },
    events: ev.map(([m, s, p, a = null, d = "Normal Goal"]) => ({
      time: { elapsed: m }, team: { id: id * 10 + s }, player: { name: p }, assist: { name: a },
      type: d.startsWith("Goal Disallowed") ? "Var" : "Goal", detail: d,
    })),
  };
}

export const demoFixtures: RawFixture[] = [
  fx(1, 39, "Premier League", "2H", 67, "North Harbour", "Kingsmoor", [2, 1], [[12, 0, "Mensah", "Koné"], [38, 1, "Carter", null, "Penalty"], [63, 1, "Bamba", null, "Goal Disallowed - offside"], [66, 0, "Koné", "Mensah"]]),
  fx(2, 140, "Liga", "HT", 45, "Puerto Alto", "Sierra Roja", [0, 0]),
  fx(3, 135, "Serie A", "1H", 29, "Monte Chiaro", "Porto Vecchio", [1, 0], [[21, 0, "Ricci", "Greco"]]),
  fx(4, 78, "Bundesliga", "FT", 90, "Waldstadt", "Rheinfeld", [1, 1], [[34, 0, "Wagner"], [81, 1, "Becker", "Krüger"]]),
  fx(5, 61, "Ligue 1", "NS", null, "Val-de-Brume", "Port-Clair", null),
];
