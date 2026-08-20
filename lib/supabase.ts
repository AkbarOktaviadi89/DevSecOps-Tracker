import { createClient, SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Supabase aktif hanya jika kedua env terisi. Jika tidak, app jatuh ke localStorage.
export const supabase: SupabaseClient | null =
  url && key ? createClient(url, key) : null;

export const supabaseEnabled = Boolean(supabase);
