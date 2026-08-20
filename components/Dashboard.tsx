"use client";
import Link from "next/link";
import { PHASES, ALL_TASK_IDS, TOOL_STACK, OWNER } from "@/lib/curriculum";
import { useProgress } from "@/lib/useProgress";
import { ProgressRing } from "./ProgressRing";

function phaseStats(done: Record<string, boolean>) {
  return PHASES.map((p) => {
    const ids = p.topics.flatMap((t) => t.tasks.map((x) => x.id));
    const c = ids.filter((id) => done[id]).length;
    return { id: p.id, total: ids.length, complete: c, pct: ids.length ? Math.round((c / ids.length) * 100) : 0 };
  });
}

export default function Dashboard() {
  const { done, loaded, supabaseEnabled, syncing } = useProgress();
  const totalDone = ALL_TASK_IDS.filter((id) => done[id]).length;
  const pct = ALL_TASK_IDS.length ? Math.round((totalDone / ALL_TASK_IDS.length) * 100) : 0;
  const stats = phaseStats(done);

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14">
      {/* Hero */}
      <header className="mb-12">
        <div className="mono mb-3 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-fog">
          <span className="rounded-full border border-line px-2.5 py-1">roadmap</span>
          <span className="text-amber">// jalur devsecops</span>
          <span className="text-fog/60">· industri indonesia 2026</span>
        </div>
        <h1 className="display text-4xl font-bold leading-[1.05] text-paper md:text-6xl">
          Dari <span className="text-amber">dev + sysadmin</span><br />ke DevSecOps Engineer.
        </h1>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-fog">
          Tracker pembelajaran {OWNER.name}. {PHASES.length} fase, {ALL_TASK_IDS.length} langkah konkret, tiap langkah dibedah lengkap
          dengan link materi. Centang saat selesai — progres tersimpan otomatis.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {OWNER.assets.map((a) => (
            <span key={a} className="mono rounded-lg border border-line bg-surface px-2.5 py-1 text-[11px] text-paper">{a}</span>
          ))}
        </div>
      </header>

      {/* Progress + storage state */}
      <section className="mb-14 grid gap-6 rounded-2xl border border-line bg-surface/50 p-6 md:grid-cols-[auto,1fr] md:p-8">
        <div className="grid place-items-center">
          {loaded ? <ProgressRing pct={pct} /> : <div className="h-[132px] w-[132px] animate-pulse rounded-full bg-line" />}
        </div>
        <div className="flex flex-col justify-center">
          <p className="display text-2xl font-semibold text-paper">
            {totalDone} / {ALL_TASK_IDS.length} langkah selesai
          </p>
          <p className="mt-1 text-sm text-fog">Target: {OWNER.target}.</p>
          <div className="mono mt-4 inline-flex w-fit items-center gap-2 rounded-lg border border-line bg-ink px-3 py-1.5 text-[11px]">
            <span className={`h-2 w-2 rounded-full ${supabaseEnabled ? "bg-pass" : "bg-amber"}`} />
            {supabaseEnabled ? (syncing ? "sinkron ke Supabase…" : "tersimpan di Supabase") : "tersimpan lokal (browser) — isi env untuk Supabase"}
          </div>
        </div>
      </section>

      {/* Phases */}
      <section className="mb-16">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="display text-xl font-semibold text-paper">Peta fase</h2>
          <span className="mono text-[11px] text-fog">klik fase untuk bedah lengkap →</span>
        </div>
        <div className="grid gap-4">
          {PHASES.map((p, i) => {
            const s = stats[i];
            return (
              <Link key={p.id} href={`/fase/${p.id}`}
                className="group grid gap-4 rounded-2xl border border-line bg-surface/50 p-5 card-hover md:grid-cols-[110px,1fr,150px] md:items-center md:p-6">
                <div className="mono flex items-center gap-3 md:flex-col md:items-start">
                  <span className="text-3xl font-bold text-amber">{p.code}</span>
                  <span className="text-[11px] text-fog">{p.months}</span>
                </div>
                <div>
                  <h3 className="display text-lg font-semibold text-paper group-hover:text-amber">{p.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-fog">{p.goal}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {p.pillars.map((pl) => (
                      <span key={pl} className="mono rounded border border-line px-1.5 py-0.5 text-[10px] text-fog">{pl}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="mono mb-1 flex justify-between text-[11px] text-fog">
                    <span>{s.complete}/{s.total}</span><span>{s.pct}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-line">
                    <div className="grow-line h-full rounded-full bg-amber" style={{ width: `${s.pct}%` }} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Tool stack reference */}
      <section className="mb-10">
        <h2 className="display mb-4 text-xl font-semibold text-paper">Stack tools yang dikuasai</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {TOOL_STACK.map((t) => (
            <div key={t.cat} className="flex items-baseline gap-3 rounded-xl border border-line bg-surface/40 px-4 py-3">
              <span className="mono w-24 shrink-0 text-[11px] uppercase tracking-wider text-amber">{t.cat}</span>
              <span className="text-sm text-paper">{t.tools}</span>
            </div>
          ))}
        </div>
      </section>

      <footer className="mono border-t border-line pt-6 text-[11px] leading-relaxed text-fog/70">
        Catatan: DevSecOps jarang murni entry-level — masuk lewat AppSec/SOC/Security Engineer junior dulu, geser penuh dalam 1–2 tahun.
        Portofolio pipeline &gt; sertifikat. Verifikasi tanggal &amp; syarat lowongan di portal resmi sebelum melamar.
      </footer>
    </main>
  );
}
