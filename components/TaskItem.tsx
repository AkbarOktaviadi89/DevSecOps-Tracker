"use client";
import { useState } from "react";
import type { Task } from "@/lib/curriculum";

export function TaskItem({
  task, checked, note, onToggle, onNote
}: {
  task: Task;
  checked: boolean;
  note: string;
  onToggle: () => void;
  onNote: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`rounded-xl border ${checked ? "border-pass/40 bg-pass/[0.04]" : "border-line bg-surface/60"} card-hover`}>
      <div className="flex items-start gap-3 p-4">
        <button
          onClick={onToggle}
          aria-pressed={checked}
          aria-label={checked ? "Tandai belum selesai" : "Tandai selesai"}
          className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border text-xs font-bold
            ${checked ? "border-pass bg-pass text-ink" : "border-line bg-ink text-transparent hover:border-fog"}`}
        >
          ✓
        </button>
        <div className="min-w-0 flex-1">
          <p className={`font-medium leading-snug ${checked ? "text-fog line-through" : "text-paper"}`}>
            {task.title}
          </p>
          <button onClick={() => setOpen((o) => !o)}
            className="mono mt-1 text-[11px] uppercase tracking-wider text-amber/80 hover:text-amber">
            {open ? "− tutup detail" : "+ bedah & materi"}
          </button>

          {open && (
            <div className="mt-3 space-y-3">
              <p className="text-sm leading-relaxed text-fog">{task.detail}</p>
              <div className="flex flex-wrap gap-2">
                {task.resources.map((r) => (
                  <a key={r.url} href={r.url} target="_blank" rel="noreferrer"
                    className="mono inline-flex items-center gap-1 rounded-lg border border-line bg-ink px-2.5 py-1 text-[11px] text-paper hover:border-amber/60">
                    ↗ {r.label}
                    <span className={`ml-1 rounded px-1 text-[9px] ${r.free ? "bg-pass/20 text-pass" : "bg-amber/20 text-amber"}`}>
                      {r.free ? "gratis" : "berbayar"}
                    </span>
                  </a>
                ))}
              </div>
              <textarea
                value={note}
                onChange={(e) => onNote(e.target.value)}
                placeholder="Catatan progres / link bukti (mis. URL repo, laporan bug)…"
                className="mono min-h-[60px] w-full resize-y rounded-lg border border-line bg-ink p-2.5 text-xs text-paper placeholder:text-fog/50 focus:border-amber/60"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
