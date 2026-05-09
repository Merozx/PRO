# Qalamak AI — Arabic Marketing Content Generator

Next.js SaaS-style MVP for generating Arabic marketing content.

## Deploy to Vercel

1. Upload this folder to a GitHub repo.
2. Import the repo in Vercel.
3. Add Environment Variables:

For demo mode:
```env
DEMO_MODE=true
GEMINI_MODEL=gemini-1.5-flash
```

For real Gemini API:
```env
DEMO_MODE=false
GEMINI_API_KEY=your_new_key_here
GEMINI_MODEL=gemini-1.5-flash
```

4. Deploy.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Notes

- Never commit `.env.local`.
- If an API key was shared publicly, revoke it and create a new one.
