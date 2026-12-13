// Modèle interne : les écrans ne connaissent que ces types, jamais le format d'un fournisseur.
export type Status = "live" | "finished" | "upcoming";
export type Goal = { minute: number; side: "home" | "away"; scorer: string; assist?: string; penalty: boolean; offside: boolean };
export type Match = {
  id: number; league: string; status: Status; clock: string;
  home: string; away: string; score: [number, number] | null; goals: Goal[];
};
