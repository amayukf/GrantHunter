import { createGroq } from '@ai-sdk/groq';
import { generateText } from 'ai';
import { NextResponse } from 'next/server';

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
});

export const maxDuration = 60;

export async function POST(req: Request) {
  try {
    const { profile } = await req.json();

    const { text } = await generateText({
      model: groq('llama-3.3-70b-versatile'),
      system: `You are GrantHunter, an expert AI grant researcher for African organizations.
Find 3 realistic grant opportunities matching the user profile.
Return ONLY valid JSON — no markdown, no explanation, just raw JSON.`,
      prompt: `Find 3 grants for this organization:
- Name: ${profile.orgName}
- Type: ${profile.orgType}
- Sector: ${profile.sector}
- Country: ${profile.country}
- Stage: ${profile.stage}
- Team: ${profile.teamSize}
- Mission: ${profile.mission}

Return this exact JSON structure:
{
  "grants": [
    {
      "id": 1,
      "grantName": "...",
      "funder": "...",
      "matchScore": 92,
      "matchReason": "Two sentences explaining why this matches.",
      "awardRange": "$150,000 - $300,000",
      "deadline": "May 30, 2025",
      "daysLeft": 18,
      "eligibility": "One sentence about who is eligible.",
      "applicationOutline": {
        "problemStatement": "Three sentences about the problem.",
        "proposedSolution": "Three sentences about the solution.",
        "ourApproach": "Three sentences about the approach.",
        "teamQualifications": "Two sentences about the team.",
        "budgetOverview": "Budget breakdown as text.",
        "expectedImpact": "Three measurable KPIs."
      },
      "url": "https://example.com"
    }
  ]
}`,
    });

    // Extract JSON from the response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No JSON in response');
    }

    const data = JSON.parse(jsonMatch[0]);
    return NextResponse.json(data);

  } catch (error) {
    console.error('GrantHunter API Error:', error);
    return NextResponse.json({ error: 'Failed to hunt grants' }, { status: 500 });
  }
}
