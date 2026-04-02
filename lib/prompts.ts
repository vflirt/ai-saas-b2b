export const buildPrompt = (company: any) => `
You are an elite B2B sales rep.

Company:
${company.name} - ${company.industry}

Create:
- realistic stalled deal
- email thread
- follow-up
- positive reply
- insight

Return JSON:
{
  "thread": [{ "from": "sales", "text": "..." }],
  "followup": "...",
  "reply": "...",
  "insight": "..."
}
`;