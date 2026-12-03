import 'dotenv/config';
import crypto from 'crypto';
import express, {type NextFunction, type Request, type Response} from 'express';
import fs from 'fs';
import path from 'path';
import {createServer as createViteServer} from 'vite';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const ENQUIRY_TYPES = new Set([
  'Game Testing & Playtesting',
  'Marketing Solutions',
  'Community Management',
  'Esports Operations',
  'Creator Collaborations',
  'Business Partnerships',
]);

interface StoredEnquiry {
  referenceId: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  enquiryType: string;
  message: string;
  receivedAt: string;
}

const rateBuckets = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return false;
}

function sanitizeSingleLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen);
}

function sanitizeMultiline(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function persistEnquiry(record: StoredEnquiry): void {
  const dataDir = path.resolve(process.cwd(), 'data');
  fs.mkdirSync(dataDir, {recursive: true});
  const targetFile = path.resolve(dataDir, 'enquiries.jsonl');
  if (!targetFile.startsWith(dataDir + path.sep)) {
    throw new Error('Invalid storage path');
  }
  fs.appendFileSync(targetFile, JSON.stringify(record) + '\n', {encoding: 'utf8', mode: 0o600});
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({limit: '32kb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({status: 'ok'});
  });

  app.post('/api/enquiries', (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      res.status(429).json({
        ok: false,
        error: 'Too many enquiries submitted recently. Please wait a few minutes before trying again.',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : null;
    if (!body) {
      res.status(400).json({ok: false, error: 'Invalid request payload.'});
      return;
    }

    // Honeypot check: automated bots often populate hidden fields
    const honeypot = typeof body.website === 'string' ? body.website.trim() : '';
    if (honeypot.length > 0) {
      res.status(400).json({ok: false, error: 'Submission could not be verified.'});
      return;
    }

    // Minimum interaction timing check (bots submit instantaneously)
    const formLoadedAt = typeof body.formLoadedAt === 'number' ? body.formLoadedAt : 0;
    const elapsedMs = Date.now() - formLoadedAt;
    if (!Number.isFinite(formLoadedAt) || elapsedMs < 2000 || elapsedMs > 24 * 60 * 60 * 1000) {
      res.status(400).json({
        ok: false,
        error: 'Please take a moment to review your enquiry details and try submitting again.',
      });
      return;
    }

    const name = sanitizeSingleLine(body.name, 100);
    const company = sanitizeSingleLine(body.company, 120);
    const email = sanitizeSingleLine(body.email, 160);
    const phone = sanitizeSingleLine(body.phone, 40);
    const enquiryType = sanitizeSingleLine(body.enquiryType, 80);
    const message = sanitizeMultiline(body.message, 3000);

    const fieldErrors: Record<string, string> = {};

    if (name.length < 2) {
      fieldErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (company.length < 2) {
      fieldErrors.company = 'Please enter your studio, company, or organisation name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email)) {
      fieldErrors.email = 'Please enter a valid business email address.';
    }
    const digitsOnly = phone.replace(/[^0-9]/g, '');
    if (phone.length > 0 && (digitsOnly.length < 7 || digitsOnly.length > 15)) {
      fieldErrors.phone = 'Please enter a valid phone number with country code, or leave blank if preferred.';
    }
    if (!ENQUIRY_TYPES.has(enquiryType)) {
      fieldErrors.enquiryType = 'Please select a valid enquiry area.';
    }
    if (message.length < 15) {
      fieldErrors.message = 'Please share at least 15 characters describing your project or goals.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please check the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const referenceId = `NG-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const receivedAt = new Date().toISOString();

    const record: StoredEnquiry = {
      referenceId,
      name,
      company,
      email,
      phone,
      enquiryType,
      message,
      receivedAt,
    };

    try {
      persistEnquiry(record);
    } catch {
      res.status(500).json({
        ok: false,
        error:
          'We encountered a storage error while recording your enquiry. Please message us on WhatsApp at +91 894 932 8142.',
      });
      return;
    }

    const whatsappLines = [
      `*NAMOR GLOBAL — NEW ENQUIRY (${referenceId})*`,
      '',
      `*Name:* ${name}`,
      `*Company / Organisation:* ${company}`,
      `*Business Email:* ${email}`,
      ...(phone ? [`*Phone:* ${phone}`] : []),
      `*Enquiry Type:* ${enquiryType}`,
      '',
      `*Project Details:*`,
      message,
    ];
    const whatsappMessage = whatsappLines.join('\n');
    const whatsappUrl = `https://wa.me/918949328142?text=${encodeURIComponent(whatsappMessage)}`;

    res.status(201).json({
      ok: true,
      referenceId,
      receivedAt,
      whatsappMessage,
      whatsappUrl,
      message: 'Your enquiry is verified and ready to send to our WhatsApp business desk.',
    });
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir, {index: false}));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    void err;
    if (!res.headersSent) {
      res.status(500).json({ok: false, error: 'An unexpected server error occurred.'});
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Namor Global server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
