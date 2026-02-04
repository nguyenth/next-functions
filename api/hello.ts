import type { VercelRequest, VercelResponse } from '@vercel/node';

function handler(request: VercelRequest, response: VercelResponse) {
  const { name } = request.query;
  response.status(200).json({
    message: `Hello, ${name || 'World'}! This is a TypeScript Vercel Function.`
  });
}

module.exports = handler