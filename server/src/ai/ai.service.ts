import { Injectable, Logger } from '@nestjs/common';

const SYSTEM_PROMPT = `You are a support triage assistant. Given a user support request, respond ONLY with a valid JSON object. Do not include any explanation, markdown, or code blocks.

The JSON must match this exact shape:
{
  "category": "billing" | "support" | "feedback" | "general",
  "summary": "<one sentence summary of the request under 100 characters>",
  "urgency": "low" | "medium" | "high"
}

Rules:
- category must be exactly one of: billing, support, feedback, general
- urgency must be exactly one of: low, medium, high
- - summary must be a single clear sentence about the issue only, do not include name or email in the summary
- Return nothing except the JSON object`;

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);

  async enrichRequest(name: string, email: string, message: string): Promise<{
    category: string | null;
    summary: string | null;
    urgency: string | null;
  }> {
    const fallback = { category: null, summary: null, urgency: null };

    try {
      const res = await fetch(`${process.env.OPENROUTER_BASE_URL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'openrouter/auto',
          messages: [
            {
              role: 'system',
              content: SYSTEM_PROMPT,
            },
            {
              role: 'user',
              content: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
            },
          ],
          temperature: 0.2,
        }),
      });

      if (!res.ok) {
        this.logger.error(`OpenRouter error: ${res.status}`);
        return fallback;
      }

      const data = await res.json();
      const raw = data?.choices?.[0]?.message?.content;

      if (!raw) return fallback;

      // strip markdown code blocks just in case model wraps response
      const cleaned = raw.trim().replace(/^```json|^```|```$/g, '').trim();

      const parsed = JSON.parse(cleaned);

      const validCategories = ['billing', 'support', 'feedback', 'general'];
      const validUrgencies = ['low', 'medium', 'high'];

      return {
        category: validCategories.includes(parsed.category) ? parsed.category : null,
        summary: typeof parsed.summary === 'string' ? parsed.summary : null,
        urgency: validUrgencies.includes(parsed.urgency) ? parsed.urgency : null,
      };
    } catch (err) {
      this.logger.error('AI enrichment failed', (err as any)?.message);
      return fallback;
    }
  }
}