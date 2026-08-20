"use client";
import Link from "next/link";
import type { Phase } from "@/lib/curriculum";
import { useProgress } from "@/lib/useProgress";
import { TaskItem } from "@/components/TaskItem";

export default function PhaseView({ phase, prevId, nextId }:
  { phase: Phase; prevId: string | null; nextId: string | null }) {
  const { done, notes, toggle, setNote, loaded } = useProgress();
  const ids = phase.topics.flatMap((t) => t.tasks.map((x) => x.id));
  const complete = ids.filter((id) => done[id]).length;
  const pct = ids.length ? Math.round((complete / ids.length) * 100) : 0;

  return (
    <main className="mx-auto max-w-3xl px-5 py-10 md:px-8 md:py-14">
      <Link href="/" className="mono text-[11px] uppercase tracking-wider text-fog hover:text-amber">← dashboard</Link>

      <header className="mt-5 border-b border-line pb-7">
        <div className="mono flex items-center gap-3 text-amber">
          <span className="text-4xl font-bold">{phase.code}</span>
          <span className="text-[11px] text-fog">{phase.months}</span>
        </div>
        <h1 className="display mt-2 text-3xl font-bold text-paper md:text-4xl">{phase.name}</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-fog">{phase.goal}</p>
        <div className="mono mt-5 flex items-center gap-3 text-[11px] text-fog">
          <div className="h-2 w-40 overflow-hidden rounded-full bg-line">
            <div className="grow-line h-full bg-amber" style={{ width: `${loaded ? pct : 0}%` }} />
          </div>
          <span>{complete}/{ids.length} · {pct}%</span>
        </div>
      </header>

      <section className="mt-8 rounded-2xl border border-amber/30 bg-amber/[0.04] p-6">
        <h2 className="mono text-[11px] uppercase tracking-[0.2em] text-amber">Target lulus fase ini</h2>
        <p className="mt-2 text-sm leading-relaxed text-fog">{phase.milestone.summary}</p>
        <ul className="mt-4 space-y-2">
          {phase.milestone.criteria.map((c, i) => (
            <li key={i} className="flex gap-2 text-sm leading-relaxed text-paper">
              <span className="mono shrink-0 text-amber">▸</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-9 space-y-10">
        {phase.topics.map((topic) => (
          <section key={topic.id}>
            <h2 className="display text-lg font-semibold text-paper">{topic.name}</h2>
            <p className="mt-1 mb-4 text-sm leading-relaxed text-fog">
              <span className="mono text-[10px] uppercase tracking-wider text-amber/80">kenapa · </span>
              {topic.why}
            </p>
            <div className="space-y-3">
              {topic.tasks.map((task) => (
                <TaskItem key={task.id} task={task}
                  checked={Boolean(done[task.id])} note={notes[task.id] ?? ""}
                  onToggle={() => toggle(task.id)} onNote={(v) => setNote(task.id, v)} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <nav className="mt-12 flex items-center justify-between border-t border-line pt-6">
        {prevId ? <Link href={`/fase/${prevId}`} className="mono text-[12px] text-fog hover:text-amber">← fase sebelumnya</Link> : <span />}
        {nextId ? <Link href={`/fase/${nextId}`} className="mono text-[12px] text-amber hover:text-paper">fase berikutnya →</Link> : <span />}
      </nav>
    </main>
  );
}
