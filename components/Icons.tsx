const ball = <><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12 8l4 3-1.5 4.5h-5L8 11z" fill="currentColor" /></>;
const icons = {
  goal: ["But", ball],
  penalty: ["But sur penalty", <>{ball}<circle cx="19" cy="5" r="5" fill="currentColor" /><path d="M17.5 8V2.5h2a1.6 1.6 0 010 3.2h-2" stroke="#fff" strokeWidth="1.3" fill="none" /></>],
  assist: ["Passe décisive", <><path d="M4 5h6l2 6 7 2c2 .6 3 2 3 4H4z" fill="currentColor" /><path d="M6 20h2M11 20h2M17 20h2" stroke="currentColor" strokeWidth="2" /></>],
  offside: ["But refusé pour hors-jeu", <><path d="M4 2v20" stroke="#000" strokeWidth="2" /><path d="M5 3h16v12H5z" fill="#F5C400" /><path d="M5 3h8v6H5zM13 9h8v6h-8z" fill="#D9161A" /></>],
  calendar: ["Calendrier", <path d="M4 5h16v15H4zM4 10h16M9 3v4M15 3v4" fill="none" stroke="currentColor" strokeWidth="2" />],
  search: ["Recherche", <path d="M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4" fill="none" stroke="currentColor" strokeWidth="2" />],
} as const;

export function Icon({ name, size = 24 }: { name: keyof typeof icons; size?: number }) {
  const [label, shape] = icons[name];
  return <svg role="img" aria-label={label} width={size} height={size} viewBox="0 0 24 24" className="shrink-0">{shape}</svg>;
}
