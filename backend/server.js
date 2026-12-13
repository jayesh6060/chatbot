import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { pathToFileURL } from 'node:url';
import { createAIProvider } from './services/ai/index.js';
import { createHealthRouter } from './routes/health.routes.js';
import { createChatRouter } from './routes/chat.routes.js';
import { createVoiceRouter } from './routes/voice.routes.js';
import { chatRateLimiter, voiceRateLimiter } from './middleware/rateLimit.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

dotenv.config();

function parseOrigins(rawOrigins) {
  if (!rawOrigins || !rawOrigins.trim()) {
    return ['http://localhost:5173', 'http://127.0.0.1:5173'];
  }
  return rawOrigins
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function parsePositiveInt(value, fallback) {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function isAllowedVercelOrigin(origin, env) {
  const vercelHosts = [
    env.VERCEL_URL,
    env.VERCEL_PROJECT_PRODUCTION_URL,
    env.VERCEL_BRANCH_URL,
  ]
    .filter(Boolean)
    .map((host) => `https://${String(host).replace(/^https?:\/\//, '')}`);
  return vercelHosts.includes(origin);
}

export function createApp(overrides = {}) {
  const env = overrides.env || process.env;
  const allowedOrigins = parseOrigins(env.CLIENT_ORIGIN);
  const maxMessageLength = parsePositiveInt(env.MAX_MESSAGE_LENGTH, 4000);
  const maxHistoryMessages = parsePositiveInt(env.MAX_HISTORY_MESSAGES, 24);
  const provider = overrides.provider || createAIProvider(env);
  const activeGenerations = overrides.activeGenerations || new Map();

  const app = express();
  app.locals.provider = provider;
  app.set('trust proxy', 1);

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin) {
          return callback(null, true);
        }
        if (
          allowedOrigins.includes('*') ||
          allowedOrigins.includes(origin) ||
          isAllowedVercelOrigin(origin, env)
        ) {
          return callback(null, true);
        }
        return callback(null, false);
      },
      methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  );

  app.use(express.json({ limit: '16mb' }));

  const healthRouter = createHealthRouter({ provider });
  const chatRouter = createChatRouter({
    provider,
    rateLimiter: overrides.disableRateLimit ? null : chatRateLimiter,
    maxMessageLength,
    maxHistoryMessages,
    activeGenerations,
  });
  const voiceRouter = createVoiceRouter({
    provider,
    rateLimiter: overrides.disableRateLimit ? null : voiceRateLimiter,
  });

  app.use(['/api/health', '/health'], healthRouter);
  app.use(['/api/chat', '/chat'], chatRouter);
  app.use(['/api/voice', '/voice'], voiceRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

const app = createApp();

const isDirectExecution =
  process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isDirectExecution) {
  const port = parsePositiveInt(process.env.PORT, 5000);
  const provider = app.locals.provider || createAIProvider(process.env);
  const info = provider.getInfo();

  app.listen(port, () => {
    console.log(`[Chat Bot] Server listening on http://localhost:${port}`);
    console.log(
      `[Chat Bot] Provider: ${info.provider} | Chat: ${info.model} | STT: ${info.sttModel} | TTS: ${info.ttsModel}`
    );
    if (!info.aiConfigured) {
      console.warn(
        '[Chat Bot] GEMINI_API_KEY is not configured in backend/.env. Health endpoint is active; chat and voice fallback will return 503.'
      );
    }
  });
}

export default app;
