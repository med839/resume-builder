import { Handler } from '@netlify/functions'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

const SYSTEM_PROMPTS: Record<string, string> = {
  'generate-summary': `You are a professional resume writer. Generate a compelling professional summary (2-3 sentences) for a job title. 
Focus on years of experience, key skills, and career achievements. Keep it concise and impactful.`,

  'improve-summary': `You are a professional resume writer. Improve the given professional summary to make it more impactful, 
concise, and compelling. Maintain the original meaning but enhance the language and structure.`,

  'rewrite-experience': `You are a professional resume writer. Rewrite the given work experience description to be more 
impactful using strong action verbs and quantifiable achievements. Use bullet points format.`,

  'suggest-skills': `You are a career coach. Given a job title and existing skills, suggest additional relevant skills 
that would strengthen the resume. Return them as a comma-separated list. Focus on both technical and soft skills.`,

  'generate-project-description': `You are a technical writer. Generate a concise project description (2-3 sentences) 
that highlights the technical implementation, features, and impact of the given project.`,
}

export const handler: Handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  }

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' }
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' }),
    }
  }

  try {
    const { action, content, context } = JSON.parse(event.body || '{}')

    if (!action || !content) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Missing required fields: action, content' }),
      }
    }

    const systemPrompt = SYSTEM_PROMPTS[action]
    if (!systemPrompt) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: `Unknown action: ${action}` }),
      }
    }

    let userMessage = content
    if (context) {
      userMessage = `Content: ${content}\n\nContext: ${context}`
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
      max_tokens: 500,
      temperature: 0.7,
    })

    const result = completion.choices[0]?.message?.content?.trim() || ''

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ result }),
    }
  } catch (error) {
    console.error('AI function error:', error)
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: error instanceof Error ? error.message : 'Internal server error',
      }),
    }
  }
}
