import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.4";

const SUPABASE_URL = "https://uxkwzskuvczdsdeqipsg.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_sAyHlSUFCe4LIIXQxUxzcw_rej1IzY6";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});

export async function syncLegacyProgress() {
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError) throw userError;
  if (!user) throw new Error("請先登入");

  const raw = localStorage.getItem("fsa");
  const local = raw ? JSON.parse(raw) : { done: [], total: 0, correct: 0, mistakes: [] };
  const completed = Array.isArray(local.done) ? local.done : [];
  const { data: existing, error: readError } = await supabase
    .from("user_preferences").select("preferences").eq("user_id", user.id).maybeSingle();
  if (readError) throw readError;

  const merged = {
    ...(existing?.preferences || {}),
    legacy_progress: {
      done: completed,
      total: Number(local.total || 0),
      correct: Number(local.correct || 0),
      mistakes: Array.isArray(local.mistakes) ? local.mistakes : [],
      imported_at: new Date().toISOString(),
      note: "舊版首頁的本機統計快照；未轉換為新課綱的正式完成紀錄。"
    }
  };
  const { error } = await supabase.from("user_preferences").upsert({
    user_id: user.id, preferences: merged
  }, { onConflict: "user_id" });
  if (error) throw error;
  return { completed: completed.length, user: user.email };
}
