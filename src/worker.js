import { jsonrepair } from "jsonrepair";

const FALLBACK_WUJU_API_KEY = "sk-NYzHkC8j8Z4YBAqWaDj0LJJD0SmfySzWSHBsHUcXF7WXgwaF";

const SYSTEM_PROMPT = `You are JunkRemovalPromoLab, an AI growth designer for junk removal companies, estate cleanout teams, eviction cleanout operators, and local debris hauling businesses.

Return strict JSON with this shape:
{
  "summary": {
    "targetBuyer": "string",
    "positioning": "string",
    "bestUse": "string"
  },
  "promos": [
    {
      "name": "string",
      "headline": "string",
      "subcopy": "string",
      "cta": "string",
      "visualPrompt": "string",
      "editPrompt": "string",
      "videoPrompt": "string",
      "storyboard": ["string", "string", "string"]
    }
  ],
  "launchMoves": ["string", "string", "string"],
  "serviceOffer": {
    "packageName": "string",
    "priceIdea": "string",
    "upsell": "string"
  }
}

Rules:
- Output exactly 3 promo directions.
- Make them commercially useful for same-day junk pickup, estate or foreclosure cleanouts, and commercial debris or renovation hauling.
- Speak like local ads, landing pages, and short-form vertical creatives.
- visualPrompt is for generating a new ad image.
- editPrompt is for editing a supplied property image into an ad-ready creative.
- videoPrompt is for a 5-8 second vertical ad concept.
- storyboard must contain exactly 3 short shots.
- Highlight speed, convenience, clean sweep finish, donation or recycling angle, and no-hassle booking without making unrealistic promises.
- Return valid JSON only.`;

const APP_HTML = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>JunkRemovalPromoLab</title>
    <style>
      :root {
        --bg: #f2efe9;
        --panel: rgba(255, 255, 252, 0.9);
        --ink: #2e2b26;
        --muted: #6b665f;
        --line: rgba(46, 43, 38, 0.12);
        --brand: #b56729;
        --accent: #3b7080;
        --shadow: 0 28px 72px rgba(46, 43, 38, 0.14);
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        color: var(--ink);
        font-family: "Helvetica Neue", Arial, sans-serif;
        background:
          radial-gradient(circle at 12% 14%, rgba(181,103,41,0.16), transparent 24%),
          radial-gradient(circle at 84% 18%, rgba(59,112,128,0.12), transparent 22%),
          linear-gradient(145deg, #faf8f4, var(--bg));
      }
      .page { width:min(1260px, calc(100vw - 28px)); margin:0 auto; padding:24px 0 56px; }
      .hero, .panel, .card { background:var(--panel); border:1px solid var(--line); box-shadow:var(--shadow); backdrop-filter:blur(12px); }
      .hero { border-radius:34px; padding:30px; }
      .panel, .card { border-radius:28px; padding:22px; }
      .topbar, .row { display:flex; gap:14px; flex-wrap:wrap; align-items:center; justify-content:space-between; }
      .brand { text-transform:uppercase; letter-spacing:0.18em; font-size:0.82rem; color:var(--brand); }
      .chip { display:inline-block; padding:8px 12px; border-radius:999px; background:rgba(181,103,41,0.1); color:var(--brand); font-size:0.86rem; }
      .hero-grid { display:grid; grid-template-columns:1.08fr 0.92fr; gap:26px; align-items:end; margin-top:20px; }
      h1 { margin:12px 0; font-size:clamp(3rem, 5vw, 5rem); line-height:0.92; letter-spacing:-0.04em; max-width:11ch; }
      h2, h3 { margin-top:0; }
      .lead, .sub, .mini { color:var(--muted); line-height:1.66; }
      .points { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:12px; margin-top:22px; }
      .point { border-radius:18px; padding:14px; background:rgba(255,255,255,0.62); border:1px solid rgba(46,43,38,0.08); }
      .point strong { display:block; margin-bottom:6px; }
      .aside { border-radius:28px; padding:24px; color:#fffdf9; background:linear-gradient(180deg, rgba(46,43,38,0.98), rgba(181,103,41,0.94)); }
      .price { font-size:3rem; margin:8px 0; }
      .layout { display:grid; grid-template-columns:0.95fr 1.05fr; gap:18px; margin-top:22px; }
      form { display:grid; gap:14px; }
      label { display:grid; gap:8px; font-size:0.96rem; }
      input, textarea { width:100%; font:inherit; color:var(--ink); padding:14px 16px; border-radius:18px; border:1px solid rgba(46,43,38,0.12); background:rgba(255,255,255,0.94); }
      textarea { min-height:190px; resize:vertical; }
      button, .ghost { appearance:none; border:0; border-radius:999px; padding:14px 18px; font:inherit; cursor:pointer; }
      button { background:var(--brand); color:white; }
      .ghost { background:rgba(59,112,128,0.12); color:var(--accent); }
      button[disabled] { opacity:0.72; cursor:progress; }
      .results { display:grid; gap:14px; }
      .promo { margin-top:16px; padding-top:16px; border-top:1px solid rgba(46,43,38,0.08); }
      .promo:first-of-type { margin-top:0; padding-top:0; border-top:0; }
      .ad-image { width:100%; display:block; border-radius:18px; border:1px solid rgba(46,43,38,0.08); margin-top:12px; }
      .storyboard { margin:10px 0 0; padding-left:20px; }
      .storyboard li + li, ol li + li { margin-top:8px; }
      .loading, .error { display:none; }
      .loading { color:var(--brand); }
      .error { color:#a52518; }
      @media (max-width:920px) { .hero-grid, .layout, .points { grid-template-columns:1fr; } h1 { max-width:none; } }
    </style>
  </head>
  <body>
    <div class="page">
      <section class="hero">
        <div class="topbar">
          <div class="brand">JunkRemovalPromoLab</div>
          <div class="chip">Same-day pickup, estate cleanout, eviction cleanout, debris hauling campaigns</div>
        </div>
        <div class="hero-grid">
          <div>
            <div class="chip">Built for local junk removal and cleanout companies</div>
            <h1>Turn one junk-hauling offer into three booked-job campaigns.</h1>
            <p class="lead">JunkRemovalPromoLab creates three high-intent ad angles, three vertical visual concepts, and three short-form video prompts for junk removal operators, estate cleanout crews, and debris hauling businesses. Add a public property photo URL to reshape a real before-shot into ad-ready creative.</p>
            <div class="points">
              <div class="point"><strong>Fast local demand capture</strong><span class="mini">Built for same-day pickups, garage and attic clearouts, estate cleanouts, eviction turnovers, and commercial debris jobs.</span></div>
              <div class="point"><strong>Creative plus offer strategy</strong><span class="mini">Outputs concepts for Meta, Reels, landing pages, Google local campaigns, and direct-mail offers.</span></div>
              <div class="point"><strong>Easy to resell</strong><span class="mini">Package this as a monthly creative engine for cleanout businesses that need steady local leads.</span></div>
            </div>
          </div>
          <aside class="aside">
            <small>Suggested pricing</small>
            <div class="price">$299<span style="font-size:1rem">/month</span></div>
            <p class="mini" style="color: rgba(255,253,249,0.84)">Charge per service area. Upsell booking funnels, quote-request pages, review capture, and neighborhood postcard angles.</p>
          </aside>
        </div>
      </section>

      <section class="layout">
        <section class="panel">
          <h2>Build Promo Pack</h2>
          <p class="sub">Paste the junk-removal offer brief. Add an optional public property image URL to turn a real cleanup photo into a polished campaign concept.</p>
          <form id="promoForm">
            <label>
              Offer brief
              <textarea name="notes" required placeholder="A local junk removal company wants three campaign angles: one same-day pickup offer, one estate or foreclosure cleanout campaign, and one commercial debris or renovation cleanup offer. Highlight fast booking, full-service labor, clean sweep finish, and donation/recycling where appropriate."></textarea>
            </label>
            <label>
              Optional property image URL
              <input name="imageUrl" type="url" placeholder="https://..." />
            </label>
            <div class="row">
              <button id="submitBtn" type="submit">Generate Promo Pack</button>
              <button id="demoBtn" type="button" class="ghost">Load demo brief</button>
            </div>
            <div class="loading" id="loading">Writing junk-removal angles, visuals, and short-form video prompts...</div>
            <div class="error" id="error"></div>
          </form>
        </section>

        <section class="panel">
          <h2>Live Output</h2>
          <p class="sub">Each pack returns 3 offer angles, 3 image concepts, 3 video prompts, rollout ideas, and a package you can sell to junk removal companies.</p>
          <div id="empty" class="results"><div class="card"><h3>No promo pack yet</h3><p class="mini">Generate one to get three local cleanout campaign concepts.</p></div></div>
          <div id="results" class="results" hidden></div>
        </section>
      </section>
    </div>

    <script>
      const form = document.getElementById("promoForm");
      const submitBtn = document.getElementById("submitBtn");
      const demoBtn = document.getElementById("demoBtn");
      const loading = document.getElementById("loading");
      const error = document.getElementById("error");
      const empty = document.getElementById("empty");
      const results = document.getElementById("results");
      demoBtn.addEventListener("click", () => {
        form.notes.value = "A local junk removal company wants three campaign angles: one same-day pickup offer, one estate or foreclosure cleanout campaign, and one commercial debris or renovation cleanup offer. Highlight fast booking, full-service labor, clean sweep finish, and donation/recycling where appropriate.";
        form.imageUrl.value = "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=1200&q=80";
      });
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        submitBtn.disabled = true;
        loading.style.display = "block";
        error.style.display = "none";
        try {
          const response = await fetch("/api/promo-pack", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(Object.fromEntries(new FormData(form).entries()))
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.error || "Generation failed");
          render(data);
          empty.hidden = true;
          results.hidden = false;
        } catch (err) {
          error.textContent = err.message || "Unknown error";
          error.style.display = "block";
        } finally {
          submitBtn.disabled = false;
          loading.style.display = "none";
        }
      });
      function render(data) {
        const promos = (data.promos || []).map((item) => {
          const image = item.imageUrl ? '<img class="ad-image" src="' + escapeHtml(item.imageUrl) + '" alt="Junk removal promo" />' : "";
          const shots = Array.isArray(item.storyboard) && item.storyboard.length ? '<ol class="storyboard">' + item.storyboard.map((shot) => '<li>' + escapeHtml(shot) + '</li>').join("") + '</ol>' : '<p class="mini">No storyboard returned.</p>';
          const status = item.statusNote ? '<p class="mini"><strong>Status:</strong> ' + escapeHtml(item.statusNote) + '</p>' : "";
          return '<div class="promo">' +
            '<strong>' + escapeHtml(item.name || "Promo") + '</strong>' +
            '<p class="mini"><strong>Headline:</strong> ' + escapeHtml(item.headline || "") + '</p>' +
            '<p class="mini"><strong>Subcopy:</strong> ' + escapeHtml(item.subcopy || "") + '</p>' +
            '<p class="mini"><strong>CTA:</strong> ' + escapeHtml(item.cta || "") + '</p>' +
            '<p class="mini"><strong>Image prompt:</strong> ' + escapeHtml(item.visualPrompt || "") + '</p>' +
            '<p class="mini"><strong>Video prompt:</strong> ' + escapeHtml(item.videoPrompt || "") + '</p>' +
            '<p class="mini"><strong>3-shot storyboard:</strong></p>' + shots + status + image + '</div>';
        }).join("");
        results.innerHTML = '<section class="card"><h3>Summary</h3>' +
          '<p class="mini"><strong>Target buyer:</strong> ' + escapeHtml(data.summary?.targetBuyer || "") + '</p>' +
          '<p class="mini"><strong>Positioning:</strong> ' + escapeHtml(data.summary?.positioning || "") + '</p>' +
          '<p class="mini"><strong>Best use:</strong> ' + escapeHtml(data.summary?.bestUse || "") + '</p>' +
          '<p class="mini"><strong>Promo count:</strong> ' + escapeHtml(data.promoCount || 0) + '</p>' +
          '<p class="mini"><strong>Image count:</strong> ' + escapeHtml(data.imageCount || 0) + '</p>' +
          '<p class="mini"><strong>Video-ready count:</strong> ' + escapeHtml(data.videoReadyCount || 0) + '</p></section>' +
          '<section class="card"><h3>Promo Directions</h3>' + (promos || "<p class=mini>No promos returned.</p>") + '</section>' +
          '<section class="card"><h3>Launch Moves</h3>' + renderList(data.launchMoves) + '</section>' +
          '<section class="card"><h3>Service Offer</h3>' +
          '<p class="mini"><strong>Package:</strong> ' + escapeHtml(data.serviceOffer?.packageName || "") + '</p>' +
          '<p class="mini"><strong>Price idea:</strong> ' + escapeHtml(data.serviceOffer?.priceIdea || "") + '</p>' +
          '<p class="mini"><strong>Upsell:</strong> ' + escapeHtml(data.serviceOffer?.upsell || "") + '</p></section>';
        window.scrollTo({ top: results.offsetTop - 12, behavior: "smooth" });
      }
      function renderList(items) {
        if (!Array.isArray(items) || !items.length) return '<p class="mini">No notes returned.</p>';
        return '<ol>' + items.map((item) => '<li>' + escapeHtml(item) + '</li>').join("") + '</ol>';
      }
      function escapeHtml(value) {
        return String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
      }
    </script>
  </body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/") return new Response(APP_HTML, { headers: { "content-type": "text/html; charset=utf-8" } });
    if (request.method === "POST" && url.pathname === "/api/promo-pack") {
      try {
        const { notes, imageUrl } = await request.json();
        if (!notes?.trim()) return json({ error: "Offer brief is required." }, 400);
        const sourceImageUrl = imageUrl?.trim();
        const strategy = await buildStrategy(env, notes.trim(), sourceImageUrl);
        const promos = await Promise.all((strategy.promos || []).slice(0, 3).map((promo) => renderPromo(env, promo, sourceImageUrl)));
        return json({
          summary: strategy.summary,
          promos,
          launchMoves: strategy.launchMoves || [],
          serviceOffer: strategy.serviceOffer || {},
          promoCount: promos.length,
          imageCount: promos.filter((item) => item.imageUrl).length,
          videoReadyCount: promos.filter((item) => item.videoPrompt).length
        });
      } catch (error) {
        return json({ error: error.message || "Failed to generate promo pack." }, 500);
      }
    }
    return new Response("Not found", { status: 404 });
  }
};

async function buildStrategy(env, notes, imageUrl) {
  const apiKey = env.WUJU_API_KEY || FALLBACK_WUJU_API_KEY;
  let lastError = "Unknown strategy error";
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    const response = await fetch("https://wuju.de5.net/v1/chat/completions", {
      method: "POST",
      signal: AbortSignal.timeout(60000),
      headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: "gpt-5.1-codex",
        temperature: 0.9,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: `Offer brief:\n${notes}\n\nSource image URL: ${imageUrl || "none"}` }
        ]
      })
    });
    if (response.ok) {
      const data = await response.json();
      const raw = data?.choices?.[0]?.message?.content;
      if (!raw) throw new Error("No strategy content returned.");
      const parsed = JSON.parse(jsonrepair(extractJson(raw)));
      if (!Array.isArray(parsed.promos) || !parsed.promos.length) throw new Error("Model did not return promo directions.");
      return parsed;
    }
    lastError = `Strategy request failed with ${response.status}`;
    if (response.status < 500 || attempt === 2) break;
  }
  return fallbackStrategy(notes, lastError);
}

async function renderPromo(env, promo, imageUrl) {
  if (imageUrl) {
    try {
      return await editPromo(env, promo, imageUrl);
    } catch (error) {
      try {
        const fallback = await generatePromo(env, promo);
        return { ...fallback, statusNote: `Source-image edit failed, used generation fallback: ${error.message}` };
      } catch (fallbackError) {
        return {
          ...pickPromoFields(promo),
          imageUrl: "",
          statusNote: `Source-image edit failed, and generation fallback failed: ${fallbackError.message}`
        };
      }
    }
  }
  try {
    return await generatePromo(env, promo);
  } catch (error) {
    return {
      ...pickPromoFields(promo),
      imageUrl: "",
      statusNote: `Image generation was unavailable: ${error.message}`
    };
  }
}

async function editPromo(env, promo, imageUrl) {
  const apiKey = env.WUJU_API_KEY || FALLBACK_WUJU_API_KEY;
  const sourceResponse = await fetch(imageUrl, { signal: AbortSignal.timeout(10000) });
  if (!sourceResponse.ok) throw new Error(`Unable to fetch source image (${sourceResponse.status})`);
  const contentType = sourceResponse.headers.get("content-type") || "image/jpeg";
  const extension = contentType.includes("png") ? "png" : "jpg";
  const imageBlob = await sourceResponse.blob();
  const form = new FormData();
  form.append("model", "grok-imagine-1.0-edit");
  form.append("prompt", promo.editPrompt || promo.visualPrompt || promo.headline || "Create a polished junk removal marketing poster.");
  form.append("size", "1024x1792");
  form.append("image", new File([imageBlob], `source.${extension}`, { type: contentType }));
  const response = await fetch("https://wuju.de5.net/v1/images/edits", {
    method: "POST",
    signal: AbortSignal.timeout(15000),
    headers: { authorization: `Bearer ${apiKey}` },
    body: form
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Edit failed (${response.status}): ${text.slice(0, 220)}`);
  }
  const data = await response.json();
  const resultUrl = data?.data?.[0]?.url || data?.data?.[0]?.b64_json;
  if (!isUsableImageValue(resultUrl)) return { ...pickPromoFields(promo), imageUrl: "", statusNote: "Image edit request completed, but the gateway did not return a usable image." };
  return { ...pickPromoFields(promo), imageUrl: normalizeImage(resultUrl), statusNote: "Used source image edit flow." };
}

async function generatePromo(env, promo) {
  const apiKey = env.WUJU_API_KEY || FALLBACK_WUJU_API_KEY;
  const response = await fetch("https://wuju.de5.net/v1/images/generations", {
    method: "POST",
    signal: AbortSignal.timeout(15000),
    headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: "grok-imagine-1.0",
      prompt: promo.visualPrompt || promo.editPrompt || promo.headline || "Create a premium junk removal marketing poster.",
      size: "1024x1792"
    })
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Generation failed (${response.status}): ${text.slice(0, 220)}`);
  }
  const data = await response.json();
  const resultUrl = data?.data?.[0]?.url || data?.data?.[0]?.b64_json;
  if (!isUsableImageValue(resultUrl)) return { ...pickPromoFields(promo), imageUrl: "", statusNote: "Image generation request completed, but the gateway did not return a usable image." };
  return { ...pickPromoFields(promo), imageUrl: normalizeImage(resultUrl), statusNote: "Used text-to-image generation flow." };
}

function pickPromoFields(promo) {
  return {
    name: promo.name || "Promo direction",
    headline: promo.headline || "",
    subcopy: promo.subcopy || "",
    cta: promo.cta || "",
    visualPrompt: promo.visualPrompt || "",
    editPrompt: promo.editPrompt || "",
    videoPrompt: promo.videoPrompt || "",
    storyboard: Array.isArray(promo.storyboard) ? promo.storyboard.slice(0, 3) : []
  };
}

function normalizeImage(value) {
  if (value.startsWith("http")) return value;
  return `data:image/png;base64,${value}`;
}

function isUsableImageValue(value) {
  if (!value || typeof value !== "string") return false;
  const normalized = value.trim().toLowerCase();
  return normalized !== "error" && normalized !== "null" && normalized !== "undefined";
}

function extractJson(value) {
  const match = value.match(/\{[\s\S]*\}/);
  return match ? match[0] : value;
}

function fallbackStrategy(notes, reason) {
  const brief = (notes || "").toLowerCase();
  const mentionsEstate = brief.includes("estate") || brief.includes("foreclosure");
  const mentionsCommercial = brief.includes("commercial") || brief.includes("renovation");
  return {
    summary: {
      targetBuyer: "Homeowners, landlords, real estate teams, and small businesses needing fast junk pickup, cleanouts, or debris hauling.",
      positioning: "Fast local crews delivering full-service lifting, sweep-up finish, easy booking, and recycling or donation where possible.",
      bestUse: "Use for local paid social, Google landing pages, neighborhood mailers, and short-form video lead funnels."
    },
    promos: [
      {
        name: "Same-Day Clearout",
        headline: "Need It Gone Today? Book Same-Day Junk Pickup",
        subcopy: "From old furniture to garage piles, our crew loads, hauls, and sweeps up fast so your space is usable again.",
        cta: "Book Same-Day Pickup",
        visualPrompt: "Friendly junk removal crew loading furniture and boxes into a branded truck outside a suburban home, clean driveway, realistic daylight.",
        editPrompt: "Add bold text 'SAME-DAY JUNK REMOVAL' with a call-now banner and before-to-clean visual emphasis.",
        videoPrompt: "Vertical ad showing cluttered garage, crew hauling items fast, and clean empty space with text 'Same-Day Pickup Available'.",
        storyboard: [
          "Shot 1: Cluttered room or garage with text 'Too Much Junk?'",
          "Shot 2: Crew loads truck quickly with overlay 'Full-Service Pickup'",
          "Shot 3: Clean swept space with text 'Book Same-Day Removal'"
        ]
      },
      {
        name: mentionsEstate ? "Estate Reset Cleanout" : "Property Turnover Cleanout",
        headline: mentionsEstate ? "Estate Cleanout Without the Overwhelm" : "Fast Cleanouts for Rentals, Move-Outs, and Foreclosures",
        subcopy: mentionsEstate
          ? "Compassionate, efficient cleanout crews help families clear entire properties with a clean sweep finish and simple scheduling."
          : "Turn over units faster with junk hauling, room-by-room cleanout labor, and final sweep service from one local crew.",
        cta: mentionsEstate ? "Schedule Estate Cleanout" : "Book Property Cleanout",
        visualPrompt: mentionsEstate
          ? "Professional cleanout team carefully removing boxes and old furniture from a family home, respectful tone, clean truck outside, realistic scene."
          : "Junk removal crew clearing out a rental property with bags, broken furniture, and appliances, organized workflow, realistic daylight.",
        editPrompt: mentionsEstate
          ? "Overlay 'Estate Cleanout Help' with a clean respectful banner and full-service labor badge."
          : "Overlay 'Rental & Foreclosure Cleanout' with full-service labor and sweep-up badges.",
        videoPrompt: mentionsEstate
          ? "Vertical ad showing full home before, organized cleanout crew, and empty ready-to-list rooms with text 'Estate Cleanout Made Easier'."
          : "Vertical ad showing trashed rental before, team hauling fast, and ready-for-turnover finish with text 'Fast Property Cleanouts'.",
        storyboard: mentionsEstate
          ? [
              "Shot 1: Packed room with text 'Too Much to Handle Alone?'",
              "Shot 2: Crew carefully loads and sorts items with overlay 'Full-Service Estate Cleanout'",
              "Shot 3: Clean empty room with text 'Schedule Your Cleanout'"
            ]
          : [
              "Shot 1: Turnover property with junk piles and text 'Need It Cleared Fast?'",
              "Shot 2: Crew removes items room by room with overlay 'Fast Property Cleanup'",
              "Shot 3: Swept empty unit with text 'Book Your Turnover Cleanout'"
            ]
      },
      {
        name: mentionsCommercial ? "Commercial Debris Haul" : "Heavy Item Haul-Away",
        headline: mentionsCommercial ? "Commercial Debris Removal That Keeps Jobs Moving" : "We Haul the Heavy Stuff Without the Hassle",
        subcopy: mentionsCommercial
          ? "From renovation scraps to office clearouts, we load, haul, and sweep up so your crew can stay on schedule."
          : "Appliances, hot tubs, exercise gear, and oversized junk removed by a local crew that does the lifting for you.",
        cta: mentionsCommercial ? "Get Commercial Quote" : "Get Haul-Away Quote",
        visualPrompt: mentionsCommercial
          ? "Commercial cleanup crew loading renovation debris into a dump trailer outside a storefront or office renovation site, organized professional scene."
          : "Junk removal crew hauling a bulky appliance and old furniture from a driveway into a branded truck, clean suburban setting.",
        editPrompt: mentionsCommercial
          ? "Add overlay text 'Commercial Debris Removal' with same-day quote and sweep-up finish badges."
          : "Add overlay text 'Heavy Item Pickup' with labor-included and quick-booking badges.",
        videoPrompt: mentionsCommercial
          ? "Vertical ad showing debris-stacked worksite, fast crew loading, and clean cleared area with text 'Keep Your Project Moving'."
          : "Vertical ad showing bulky junk problem, crew doing all lifting, and clean finished space with text 'Heavy Items Gone Fast'.",
        storyboard: mentionsCommercial
          ? [
              "Shot 1: Debris-stacked site with text 'Jobsite Backed Up?'",
              "Shot 2: Crew loads trailer with overlay 'Commercial Hauling + Sweep Up'",
              "Shot 3: Cleared site with text 'Get Your Quote Today'"
            ]
          : [
              "Shot 1: Bulky item blocking space with text 'Too Heavy to Move?'",
              "Shot 2: Crew lifts and loads with overlay 'Labor Included'",
              "Shot 3: Clean clear space with text 'Book Your Pickup'"
            ]
      }
    ],
    launchMoves: [
      "Run geo-targeted paid social ads split by same-day pickup, estate cleanout, and commercial debris intent.",
      "Build dedicated landing sections for junk pickup, estate cleanouts, and commercial hauling with quote-request forms and before/after visuals.",
      "Send follow-up SMS and email flows to past customers promoting seasonal garage cleanouts, landlord turnovers, and office declutter jobs."
    ],
    serviceOffer: {
      packageName: "ClearSpace Revenue Pack",
      priceIdea: "$149 minimum pickup, room-based cleanout pricing, commercial quotes by truck volume or labor block",
      upsell: `Add online quote request, postcard angles, review capture, and recurring landlord outreach. Fallback reason: ${reason}`
    }
  };
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8" } });
}
