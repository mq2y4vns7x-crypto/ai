import { createOpenAI } from '@ai-sdk/openai';
import { streamText } from 'ai';

// This is the "Safe" way that doesn't need extra packages
const openrouter = createOpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
});

export const runtime = 'edge'; // Adding this line helps Vercel handle the chat better

export async function POST(req: Request) {
  const { messages } = await req.json();
  const result = await streamText({
    model: openrouter('xiaomi/mimo-v2-flash:free'), 
    messages,
  });
  return result.toDataStreamResponse();
}
