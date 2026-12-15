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

  const { error: prefError } = await supabase.from("user_preferences").upsert({
    user_id: user.id,
    preferences: {
      legacy_progress: {
        done: completed,
        total: Number(local.total || 0),
        correct: Number(local.correct || 0),
        mistakes: Array.isArray(local.mistakes) ? local.mistakes : [],
        imported_at: new Date().toISOString()
      }
    }
  }, { onConflict: "user_id" });
  if (prefError) throw prefError;

  const rows = completed.map(key => {
    const [subjectIndex, sectionIndex] = key.split("-").map(Number);
    const subjectIds = ["law", "fire", "water", "alarm"];
    return {
      user_id: user.id,
      subject_id: subjectIds[subjectIndex],
      section_key: String(sectionIndex),
      status: "completed",
      mastery_level: 1,
      last_studied_at: new Date().toISOString(),
      progress_data: { imported_from: "localStorage", legacy_key: key }
    };
  }).filter(row => row.subject_id);

  if (rows.length) {
    const { error } = await supabase.from("learning_progress").upsert(rows, {
      onConflict: "user_id,subject_id,section_key"
    });
    if (error) throw error;
  }
  return { completed: rows.length, user: user.email };
}
