import AnimatedLogo from "@/components/AnimatedLogo";
import LiveBoard from "@/components/LiveBoard";
import { Icon } from "@/components/Icons";
import { getMatches } from "@/lib/matches";

export default async function Home() {
  const { matches, demo } = await getMatches();
  return (
    <div className="mx-auto min-h-dvh max-w-2xl pb-6">
      <header className="flex items-center justify-between bg-black px-4 py-3 text-white">
        <h1 className="w-36"><AnimatedLogo /></h1>
        <div className="flex">
          <button disabled aria-label="Chercher par date (bientôt)" className="grid size-11 place-items-center"><Icon name="calendar" /></button>
          <button disabled aria-label="Rechercher (bientôt)" className="grid size-11 place-items-center"><Icon name="search" /></button>
        </div>
      </header>
      <LiveBoard matches={matches} demo={demo} />
    </div>
  );
}
