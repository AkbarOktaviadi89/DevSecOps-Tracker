import { PHASES } from "@/lib/curriculum";
import PhaseView from "./PhaseView";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return PHASES.map((p) => ({ id: p.id }));
}

export default function Page({ params }: { params: { id: string } }) {
  const idx = PHASES.findIndex((p) => p.id === params.id);
  if (idx === -1) return notFound();
  const phase = PHASES[idx];
  const prevId = idx > 0 ? PHASES[idx - 1].id : null;
  const nextId = idx < PHASES.length - 1 ? PHASES[idx + 1].id : null;
  return <PhaseView phase={phase} prevId={prevId} nextId={nextId} />;
}
