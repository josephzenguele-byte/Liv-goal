import { normalize } from "./providers/api-football";
import { demoFixtures } from "./providers/demo";

// Point d'entrée unique : la vraie API sera branchée ici, côté serveur.
export async function getMatches() {
  return { demo: true, matches: demoFixtures.map(normalize) };
}
