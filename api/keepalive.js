export default async function handler(req, res) {
  const url =
    "https://befvkdebqribtmebbvpl.supabase.co/rest/v1/assessment_submissions?limit=1";
  const apiKey = process.env.SUPABASE_ANON_KEY;

  if (!apiKey) {
    console.error("SUPABASE_ANON_KEY environment variable is not set");
    return res.status(500).json({ error: "Missing SUPABASE_ANON_KEY" });
  }

  const timestamp = new Date().toISOString();

  try {
    const response = await fetch(url, {
      headers: {
        apikey: apiKey,
      },
    });

    if (response.status === 200) {
      const message = `✅ Supabase keepalive ping successful (200 OK) at ${timestamp}`;
      console.log(message);
      return res.status(200).json({ ok: true, message });
    } else if (response.status === 503) {
      const message = `⚠️ Supabase project appears to be PAUSED (503) at ${timestamp} — manual intervention may be needed`;
      console.warn(message);
      return res.status(200).json({ ok: false, message });
    } else {
      const message = `❓ Unexpected HTTP status code: ${response.status} at ${timestamp}`;
      console.warn(message);
      return res.status(200).json({ ok: false, message });
    }
  } catch (err) {
    const message = `❌ Request failed at ${timestamp}: ${err.message}`;
    console.error(message);
    return res.status(500).json({ ok: false, message });
  }
}
