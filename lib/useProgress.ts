"use client";
import { useEffect, useState, useCallback } from "react";
import { supabase, supabaseEnabled } from "./supabase";

const LS_KEY = "devsecops_progress_v1";
const NOTE_KEY = "devsecops_notes_v1";

// Progress = set of completed task ids. Notes = map taskId -> string.
export function useProgress() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [loaded, setLoaded] = useState(false);
  const [syncing, setSyncing] = useState(false);

  // Load
  useEffect(() => {
    (async () => {
      if (supabaseEnabled && supabase) {
        setSyncing(true);
        const { data } = await supabase.from("progress").select("task_id, done, note");
        const d: Record<string, boolean> = {};
        const n: Record<string, string> = {};
        (data ?? []).forEach((r: any) => {
          if (r.done) d[r.task_id] = true;
          if (r.note) n[r.task_id] = r.note;
        });
        setDone(d); setNotes(n); setSyncing(false);
      } else {
        try {
          setDone(JSON.parse(localStorage.getItem(LS_KEY) ?? "{}"));
          setNotes(JSON.parse(localStorage.getItem(NOTE_KEY) ?? "{}"));
        } catch {}
      }
      setLoaded(true);
    })();
  }, []);

  const persistLocal = (d: Record<string, boolean>, n: Record<string, string>) => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(d));
      localStorage.setItem(NOTE_KEY, JSON.stringify(n));
    } catch {}
  };

  const toggle = useCallback(async (taskId: string) => {
    setDone((prev) => {
      const next = { ...prev, [taskId]: !prev[taskId] };
      if (!next[taskId]) delete next[taskId];
      persistLocal(next, notes);
      if (supabaseEnabled && supabase) {
        supabase.from("progress").upsert(
          { task_id: taskId, done: Boolean(next[taskId]), note: notes[taskId] ?? null },
          { onConflict: "task_id" }
        ).then(() => {});
      }
      return next;
    });
  }, [notes]);

  const setNote = useCallback(async (taskId: string, value: string) => {
    setNotes((prev) => {
      const next = { ...prev, [taskId]: value };
      persistLocal(done, next);
      if (supabaseEnabled && supabase) {
        supabase.from("progress").upsert(
          { task_id: taskId, done: Boolean(done[taskId]), note: value || null },
          { onConflict: "task_id" }
        ).then(() => {});
      }
      return next;
    });
  }, [done]);

  return { done, notes, toggle, setNote, loaded, syncing, supabaseEnabled };
}
