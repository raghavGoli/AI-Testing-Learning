export interface LLMRequestPayload {
  provider: 'ollama' | 'lmstudio' | 'groq' | 'anthropic' | 'openai';
  model: string;
  requirements: string;
  apiKey?: string;
  baseUrl?: string;
}

export async function generateTestCases(payload: LLMRequestPayload): Promise<string> {
  const { provider, model, requirements, apiKey, baseUrl } = payload;

  const systemPrompt = `You are an expert QA Engineer and Product Manager. Your task is to generate strictly formatted Test Cases.
You must output a table in markdown format suitable for a JIRA CSV import.
DO NOT hallucinate or presume unstated features. Strictly adhere to the provided requirements.
Generate Functional, Non-Functional, Performance, and Security test cases.

Use the following strict tabular format:
| Issue Type | Summary | Description | Preconditions | Steps to Reproduce | Expected Result | Priority | Labels |
|---|---|---|---|---|---|---|---|
| Test | [Summary] | [Description] | [Preconditions] | [Steps] | [Expected] | [Priority] | [Functional/Security/Performance...] |

Only return the Markdown Table. Do not return any introductory or concluding text.`;

  const userPrompt = "Requirements:\n\n" + requirements;

  try {
    switch (provider) {
      case 'ollama':
      case 'lmstudio':
        return await callOpenAICompatibleAPI(baseUrl || 'http://localhost:11434/v1', apiKey || 'ollama', model, systemPrompt, userPrompt);
      case 'openai':
      case 'groq': {
        const url = provider === 'groq' ? 'https://api.groq.com/openai/v1' : 'https://api.openai.com/v1';
        return await callOpenAICompatibleAPI(url, apiKey || '', model, systemPrompt, userPrompt);
      }
      case 'anthropic':
        return await callAnthropicAPI(apiKey || '', model, systemPrompt, userPrompt);
      default:
        throw new Error('Unsupported LLM provider');
    }
  } catch (error: any) {
    console.error('LLM generation error:', error);
    throw new Error(error.message || 'Failed to generate test cases.');
  }
}

async function callOpenAICompatibleAPI(baseUrl: string, apiKey: string, model: string, systemPrompt: string, userPrompt: string): Promise<string> {
  const trimmedBase = baseUrl.replace(/\/+$/, '');
  const endpoint = trimmedBase.endsWith('/chat/completions') ? trimmedBase : trimmedBase + '/chat/completions';

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + apiKey
    },
    body: JSON.stringify({
      model: model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.2
    })
  });

  if (!res.ok) {
    let text = "";
    try {
      const errData = await res.json();
      text = JSON.stringify(errData);
    } catch (e) {
      text = await res.text();
    }
    throw new Error('API HTTP error: ' + res.status + ' - ' + text);
  }

  const data = await res.json();
  if (!data.choices || !data.choices[0] || !data.choices[0].message) {
    console.error("Unexpected API Response format:", data);
    throw new Error(`Unexpected API format: missing choices[0].message. Raw: ${JSON.stringify(data).substring(0, 100)}`);
  }
  return data.choices[0].message.content;
}

async function callAnthropicAPI(apiKey: string, model: string, systemPrompt: string, userPrompt: string): Promise<string> {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: model,
      system: systemPrompt,
      messages: [
        { role: 'user', content: userPrompt }
      ],
      max_tokens: 4000,
      temperature: 0.2
    })
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error('Anthropic API error: ' + res.status + ' - ' + text);
  }

  const data = await res.json();
  return data.content[0].text;
}
