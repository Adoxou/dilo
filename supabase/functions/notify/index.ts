// dilo : Edge Function « notify »
// Appelée par un Database Webhook à chaque nouvel envoi (table files, INSERT).
// Envoie une notification aux AUTRES appareils du même compte.
// Secrets à créer dans Supabase (Edge Functions → Secrets) : VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
webpush.setVapidDetails(
  Deno.env.get("VAPID_SUBJECT") || "mailto:dilo@example.com",
  Deno.env.get("VAPID_PUBLIC_KEY")!,
  Deno.env.get("VAPID_PRIVATE_KEY")!,
);

Deno.serve(async (req) => {
  const payload = await req.json().catch(() => null);
  const r = payload?.record;
  if (!r || payload?.type !== "INSERT") return new Response("ignoré");

  const from = r.from_device || "ton autre appareil";
  const title = r.kind === "note" ? `Texte reçu de ${from}` : `Fichier reçu de ${from}`;
  const body = r.kind === "note"
    ? String(r.text || "").slice(0, 140)
    : String(r.name || "") + (r.folder ? ` · ${r.folder}` : "");

  const { data: subs, error } = await sb.from("push_subs").select("*").eq("user_id", r.user_id);
  if (error) return new Response(error.message, { status: 500 });

  let sent = 0;
  for (const s of subs || []) {
    if (s.device && s.device === r.from_device) continue; // pas de notif sur l'appareil qui envoie
    try {
      await webpush.sendNotification(s.sub, JSON.stringify({ title, body, tag: r.id, url: "./#transferts" }));
      sent++;
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) await sb.from("push_subs").delete().eq("id", s.id); // abonnement expiré
    }
  }
  return new Response(`ok (${sent})`);
});
