// utils/geminiService.js
// Powered by Groq — free tier: 14,400 req/day, no credit card needed
// Get your free key at: https://console.groq.com

const Groq = require('groq-sdk');

// Initialise client once at module load
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// Model to use — llama-3.3-70b-versatile is Groq's best free model
// Alternatives (if this hits limits): 'llama-3.1-8b-instant', 'gemma2-9b-it'
const MODEL = 'llama-3.3-70b-versatile';

/**
 * Analyzes a startup idea using Groq + LLaMA and returns structured JSON.
 *
 * Function name is kept identical so no other file needs to change.
 *
 * @param {string} ideaDescription - The user's startup idea text
 * @returns {Promise<Object>} Parsed JSON business analysis
 */
const analyzeStartupIdea = async (ideaDescription) => {
  if (!process.env.GROQ_API_KEY) {
    throw new Error('GROQ_API_KEY is not set in server/.env');
  }

  const systemPrompt = `You are a senior startup business analyst with deep expertise in 
market research, competitive analysis, and entrepreneurship. 
You always respond with pure, valid JSON only — no markdown, no explanation, no code fences.`;

  const userPrompt = `Analyze this startup idea and return ONLY a valid JSON object:

"${ideaDescription}"

Return exactly this JSON structure (no extra text, no markdown):
{
  "title": "Short catchy name for this startup (3-5 words)",
  "summary": "2-3 sentence executive summary",
  "problemStatement": "What specific problem does this solve? Be concrete.",
  "targetAudience": "Who exactly are the customers? Be specific with demographics.",
  "marketSize": "Estimated market size with realistic figures and reasoning",
  "competitors": [
    "Competitor 1 with brief description",
    "Competitor 2 with brief description",
    "Competitor 3 with brief description"
  ],
  "swot": {
    "strengths": ["Strength 1", "Strength 2", "Strength 3"],
    "weaknesses": ["Weakness 1", "Weakness 2", "Weakness 3"],
    "opportunities": ["Opportunity 1", "Opportunity 2", "Opportunity 3"],
    "threats": ["Threat 1", "Threat 2", "Threat 3"]
  },
  "revenueModels": [
    "Revenue model 1 with explanation",
    "Revenue model 2 with explanation",
    "Revenue model 3 with explanation"
  ],
  "risks": [
    "Risk 1 with mitigation strategy",
    "Risk 2 with mitigation strategy",
    "Risk 3 with mitigation strategy"
  ],
  "mvpFeatures": [
    "Core feature 1",
    "Core feature 2",
    "Core feature 3",
    "Core feature 4"
  ],
  "futureEnhancements": [
    "Enhancement 1",
    "Enhancement 2",
    "Enhancement 3"
  ],
  "difficulty": "Easy",
  "score": "7.5",
  "recommendation": "Should Build"
}

Rules:
- "difficulty" must be one of: Easy, Medium, Hard, Very Hard
- "score" must be a number string between "1.0" and "10.0"  
- "recommendation" must be one of: Should Build, Needs Improvement, High Risk
- Return ONLY the JSON object, nothing else`;

  // ── Call Groq API ─────────────────────────────────────────────────────────
  const completion = await groq.chat.completions.create({
    model: MODEL,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    temperature: 0.7,          // slight creativity, still deterministic enough
    max_tokens: 2048,          // enough for the full JSON response
    response_format: { type: 'json_object' }, // forces valid JSON — no markdown wrapping
  });

  const rawText = completion.choices[0]?.message?.content?.trim() || '';

  if (!rawText) {
    throw new Error('Groq returned an empty response');
  }

  // ── Parse JSON ────────────────────────────────────────────────────────────
  // response_format: json_object should already guarantee valid JSON,
  // but we wrap in try/catch as a safety net
  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch (parseError) {
    console.error('Groq returned non-JSON text:\n', rawText);
    throw new SyntaxError(
      `AI returned an unexpected response format. Raw: ${rawText.slice(0, 200)}`
    );
  }

  return parsed;
};

module.exports = { analyzeStartupIdea };