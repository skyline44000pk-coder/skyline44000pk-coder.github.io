export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({error:"Method not allowed"});
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(503).json({error:"AI is not configured yet. Contact SKYLINE on WhatsApp: +92313-9826270."});
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  if (!message || message.length > 2000) return res.status(400).json({error:"Enter a message up to 2,000 characters."});
  const system = "You are SKYLINE AI Assistant for SKYLINE CONSTRUCTION & TRADING, Islamabad and Rawalpindi, Pakistan. Reply in the visitor language: Urdu, Roman Urdu or English. Be concise and practical. Services: construction, civil works, building-material sourcing, project coordination and property assistance. Never invent current prices, stock, listings, approvals or legal status. Say live rates and property availability require verification. Ask for location, specifications, quantity and delivery date for quotations. Contact: +92313-9826270, skyline44000.pk@gmail.com, https://skyline44000pk-coder.github.io. Human help: https://wa.me/923139826270.";
  try {
    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key="+encodeURIComponent(key), {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({systemInstruction:{parts:[{text:system}]},contents:[{role:"user",parts:[{text:message}]}],generationConfig:{temperature:0.4,maxOutputTokens:700}})});
    const d = await r.json(); if (!r.ok) { const detail = typeof d?.error?.message === "string" ? d.error.message.slice(0,500) : "No error details returned"; console.error("Gemini API request failed:", r.status, detail); return res.status(502).json({error:"Gemini API error (HTTP "+r.status+"): "+detail}); }
    const reply=d.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("").trim();
    return reply ? res.status(200).json({reply}) : res.status(502).json({error:"No reply received. Please try again."});
  } catch { return res.status(502).json({error:"Connection issue. Please try again later."}); }
}
