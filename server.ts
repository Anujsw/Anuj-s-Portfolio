import 'dotenv/config';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { InquiryStore } from './server/store';
import {
  API_ROUTES,
  content,
  faq,
  findProject,
  findService,
  isProjectCategory,
  processCards,
  projectsByCategory,
  resume,
  services,
} from './server/content';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '127.0.0.1';
const DATA_DIR = path.resolve(__dirname, process.env.DATA_DIR || 'data');
const ADMIN_TOKEN = (process.env.ADMIN_TOKEN || '').trim();
const CONTACT_WINDOW_MS = 10 * 60 * 1000;
const CONTACT_MAX_PER_WINDOW = Math.max(1, Number(process.env.CONTACT_RATE_LIMIT || 5));

const store = new InquiryStore(DATA_DIR);

function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  const atIdx = trimmed.indexOf('@');
  const dotIdx = trimmed.lastIndexOf('.');
  return (
    trimmed.length <= 254 &&
    atIdx > 0 &&
    dotIdx > atIdx + 1 &&
    dotIdx < trimmed.length - 1 &&
    !trimmed.includes(' ')
  );
}

function clientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

const contactAttempts = new Map<string, number[]>();

function contactRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (contactAttempts.get(ip) ?? []).filter((at) => now - at < CONTACT_WINDOW_MS);
  if (recent.length >= CONTACT_MAX_PER_WINDOW) {
    contactAttempts.set(ip, recent);
    return true;
  }
  recent.push(now);
  contactAttempts.set(ip, recent);

  if (contactAttempts.size > 500) {
    for (const [key, values] of contactAttempts) {
      if (!values.some((at) => now - at < CONTACT_WINDOW_MS)) {
        contactAttempts.delete(key);
      }
    }
  }
  return false;
}

function hasAdminAccess(req: Request): boolean {
  if (!ADMIN_TOKEN) return false;
  const header = req.headers['x-admin-token'];
  const fromHeader = typeof header === 'string' ? header.trim() : '';
  const fromQuery = typeof req.query.token === 'string' ? req.query.token.trim() : '';
  return fromHeader === ADMIN_TOKEN || fromQuery === ADMIN_TOKEN;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', true);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      service: 'anuj-portfolio-express-server',
      environment: process.env.NODE_ENV || 'development',
      uptimeSeconds: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
      storage: {
        inquiriesFile: path.relative(__dirname, store.filePath),
        inquiryCount: store.count(),
      },
    });
  });

  app.get('/api/portfolio', (_req: Request, res: Response) => {
    res.json({ ok: true, ...content(), inquiryCount: store.count() });
  });

  app.get('/api/projects', (req: Request, res: Response) => {
    const raw = typeof req.query.category === 'string' ? req.query.category.trim() : '';
    if (raw && !isProjectCategory(raw)) {
      res.status(400).json({
        ok: false,
        error: `Unknown category "${raw}".`,
      });
      return;
    }
    const list = projectsByCategory(raw || undefined);
    res.json({ ok: true, category: raw || 'All', count: list.length, projects: list });
  });

  app.get('/api/projects/:slug', (req: Request, res: Response) => {
    const project = findProject(req.params.slug);
    if (!project) {
      res.status(404).json({ ok: false, error: 'Project not found.' });
      return;
    }
    const related = services().filter((service) => service.relatedProjectIds.includes(project.id));
    res.json({ ok: true, project, relatedServices: related });
  });

  app.get('/api/services', (_req: Request, res: Response) => {
    const list = services();
    res.json({ ok: true, count: list.length, services: list });
  });

  app.get('/api/services/:serviceId', (req: Request, res: Response) => {
    const service = findService(req.params.serviceId);
    if (!service) {
      res.status(404).json({ ok: false, error: 'Service not found.' });
      return;
    }
    res.json({ ok: true, service });
  });

  app.get('/api/process', (_req: Request, res: Response) => {
    res.json({ ok: true, process: processCards() });
  });

  app.get('/api/resume', (_req: Request, res: Response) => {
    res.json({ ok: true, ...resume() });
  });

  app.get('/api/faq', (_req: Request, res: Response) => {
    res.json({ ok: true, faq: faq() });
  });

  app.get('/api/stats', (_req: Request, res: Response) => {
    res.json({ ok: true, inquiries: store.stats(), content: content().counts });
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const ip = clientIp(req);
    if (contactRateLimited(ip)) {
      res.status(429).json({
        ok: false,
        error: 'Too many messages from this device. Please try again later or use the email address.',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const topic = typeof body.topic === 'string' && body.topic.trim() ? body.topic.trim() : 'General Inquiry';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || name.length > 120 || !isValidEmail(email) || !message || message.length > 4000) {
      res.status(400).json({
        ok: false,
        error: 'Please enter a valid name, email address, and message.',
      });
      return;
    }

    const record = store.add({
      name,
      email,
      topic: topic.slice(0, 120),
      message,
      source: 'website',
    });

    res.status(201).json({
      ok: true,
      id: record.id,
      receivedAt: record.receivedAt,
      message: 'Your inquiry has been received.',
    });
  });

  app.get('/api/inquiries', (req: Request, res: Response) => {
    if (!ADMIN_TOKEN) {
      res.status(503).json({
        ok: false,
        error: 'Inquiry listing is off. Set ADMIN_TOKEN in the environment to enable it.',
      });
      return;
    }
    if (!hasAdminAccess(req)) {
      res.status(401).json({ ok: false, error: 'Invalid admin token.' });
      return;
    }
    const rawLimit = typeof req.query.limit === 'string' ? Number(req.query.limit) : 50;
    const limit = Number.isFinite(rawLimit) ? rawLimit : 50;
    const inquiries = store.list(limit);
    res.json({ ok: true, count: inquiries.length, total: store.count(), inquiries });
  });

  app.delete('/api/inquiries/:id', (req: Request, res: Response) => {
    if (!ADMIN_TOKEN) {
      res.status(503).json({
        ok: false,
        error: 'Inquiry management is off. Set ADMIN_TOKEN in the environment to enable it.',
      });
      return;
    }
    if (!hasAdminAccess(req)) {
      res.status(401).json({ ok: false, error: 'Invalid admin token.' });
      return;
    }
    const removed = store.remove(req.params.id);
    if (!removed) {
      res.status(404).json({ ok: false, error: 'Inquiry not found.' });
      return;
    }
    res.json({ ok: true, remaining: store.count() });
  });

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ ok: false, error: 'Unknown API endpoint.', routes: API_ROUTES });
  });

  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    const status = (err as { status?: number } | null)?.status;
    if (status === 400) {
      res.status(400).json({ ok: false, error: 'Malformed JSON body.' });
      return;
    }
    next(err);
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        hmr: process.env.DISABLE_HMR !== 'true',
        watch: process.env.DISABLE_HMR === 'true' ? null : {},
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server listening on http://${HOST}:${PORT}`);
    console.log(`Inquiry data file: ${store.filePath}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Express server:', err);
  process.exit(1);
});
