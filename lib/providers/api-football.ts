import type { Goal, Match, Status } from "../types";

export type RawFixture = {
  fixture: { id: number; date: string; status: { short: string; elapsed: number | null } };
  league: { id: number; name: string };
  teams: { home: { id: number; name: string }; away: { id: number; name: string } };
  goals: { home: number | null; away: number | null };
  events?: { time: { elapsed: number }; team: { id: number }; player: { name: string }; assist: { name: string | null }; type: string; detail: string }[];
};

const LIVE = ["1H", "HT", "2H", "ET", "BT", "P", "INT"];
const DONE = ["FT", "AET", "PEN"];

export function normalize(r: RawFixture): Match {
  const { short, elapsed } = r.fixture.status;
  const status: Status = LIVE.includes(short) ? "live" : DONE.includes(short) ? "finished" : "upcoming";
  const time = new Date(r.fixture.date).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" });
  const goals: Goal[] = (r.events ?? []).flatMap((e) => {
    const offside = e.type === "Var" && e.detail.toLowerCase() === "goal disallowed - offside";
    const scored = e.type === "Goal" && e.detail !== "Missed Penalty";
    if (!offside && !scored) return [];
    return [{ minute: e.time.elapsed, side: e.team.id === r.teams.home.id ? "home" as const : "away" as const,
      scorer: e.player.name, assist: e.assist.name ?? undefined, penalty: e.detail === "Penalty", offside }];
  });
  return {
    id: r.fixture.id, league: r.league.name, status,
    clock: status === "upcoming" ? `${time} GMT` : short === "HT" ? "Mi-temps" : status === "finished" ? "Terminé" : `${elapsed}’`,
    home: r.teams.home.name, away: r.teams.away.name,
    score: r.goals.home === null || r.goals.away === null ? null : [r.goals.home, r.goals.away], goals,
  };
}
