import type { Match } from "@/lib/types";
import { Icon } from "./Icons";

export default function MatchCard({ m }: { m: Match }) {
  const team = (name: string, score?: number) => (
    <div className="flex items-center gap-3">
      <span className="flex-1 font-semibold">{name}</span>
      <b className="text-2xl tabular-nums">{score ?? ""}</b>
    </div>
  );
  return (
    <article className="rounded-2xl bg-white px-4 py-3">
      <p className={`text-sm font-bold ${m.status === "live" ? "text-[#0A7A3D]" : "text-[#5E5E66]"}`}>{m.status === "live" && "● "}{m.clock}</p>
      {team(m.home, m.score?.[0])}
      {team(m.away, m.score?.[1])}
      {m.goals.length > 0 && (
        <ul className="mt-2 space-y-1 border-t border-[#E2E2E6] pt-2 text-sm">
          {m.goals.map((g, i) => (
            <li key={i} className={`flex ${g.side === "away" ? "justify-end" : ""}`}>
              <span className={`flex items-center gap-1.5 ${g.offside ? "rounded-lg border border-dashed border-[#C91A1D] bg-[#FFF4F4] px-2 py-1" : ""}`}>
                <Icon name={g.offside ? "offside" : g.penalty ? "penalty" : "goal"} size={15} />
                <b className={g.offside ? "text-[#9E1215] line-through" : ""}>{g.scorer}</b>
                {g.assist && !g.offside && <><Icon name="assist" size={14} /><span className="text-[#5E5E66]">{g.assist}</span></>}
                <span className="tabular-nums text-[#5E5E66]">{g.minute}’</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
