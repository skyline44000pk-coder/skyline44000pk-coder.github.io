# MUF CivilWorks AI deployment

This branch adds a public Urdu/English chat widget and a server-side Gemini API route.

1. Deploy this repository through Vercel.
2. In Vercel Project Settings → Environment Variables, add `GEMINI_API_KEY` with the Gemini API key value.
3. Redeploy after adding the variable.
4. Test the public website and `/api/chat`.

GitHub Pages alone cannot execute `/api/chat`; Vercel or another compatible serverless host is required. Never put the API key in HTML, JavaScript, or Git.

The assistant must not invent live prices, property availability, approvals or legal status. Add production-grade rate limiting and provider quotas before promotion.
