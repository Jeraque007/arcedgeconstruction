import { randomInt } from 'node:crypto';
import nodemailer from 'nodemailer';
import { createClient } from '@supabase/supabase-js';

const QUOTE_INBOX = 'quote@arcedgeconstruction.co.za';
const PHONE_DISPLAY = '082 966 0061';
const SEND_FAILED = 'We could not send your request. Please call or WhatsApp us on ' + PHONE_DISPLAY + '.';

const LIMITS = {
  name: 100,
  email: 254,
  phone: 30,
  address: 200,
  requirements: 5000,
  expectedCompletion: 100,
  budget: 100,
};

const BUILD_TYPES = {
  repair: 'Repair',
  upgrade: 'Upgrade',
  'new-build': 'New Build',
  maintenance: 'Maintenance',
};

const HOUR_MS = 60 * 60 * 1000;
const MAX_PER_IP_PER_HOUR = 5;
const MAX_PER_EMAIL_PER_HOUR = 3;
const DB_TIMEOUT_MS = 4000;

// Per-instance only: serverless instances do not share memory. The per-email
// database check below, and a Vercel Firewall rule, cover the rest.
const recentHits = new Map();

function overMemoryLimit(key, max) {
  const now = Date.now();
  if (recentHits.size > 5000) {
    for (const [k, times] of recentHits) {
      if (now - times[times.length - 1] > HOUR_MS) recentHits.delete(k);
    }
  }
  const times = (recentHits.get(key) || []).filter((t) => now - t < HOUR_MS);
  if (times.length >= max) return true;
  times.push(now);
  recentHits.set(key, times);
  return false;
}

function getSupabase() {
  const url = process.env.SUPABASE_URL;
  // SUPABASE_SERVICE_KEY is the documented name; the other is Supabase's own.
  const key = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  try {
    return createClient(url, key, { auth: { persistSession: false } });
  } catch (err) {
    console.error('Supabase is misconfigured:', err.message);
    return null;
  }
}

async function overDatabaseLimit(supabase, email) {
  if (!supabase) return false;
  try {
    const { count, error } = await supabase
      .from('quotes')
      .select('*', { count: 'exact', head: true })
      .eq('email', email)
      .gte('created_at', new Date(Date.now() - HOUR_MS).toISOString())
      .abortSignal(AbortSignal.timeout(DB_TIMEOUT_MS));
    if (error) throw new Error(error.message || 'query failed');
    return (count || 0) >= MAX_PER_EMAIL_PER_HOUR;
  } catch (err) {
    // A database outage must not stop a genuine lead from getting through.
    console.error('Rate limit lookup failed:', err.message);
    return false;
  }
}

async function saveQuote(supabase, row) {
  if (!supabase) {
    console.error('Quote not saved: Supabase is not configured', row.quote_number);
    return;
  }
  try {
    const { error } = await supabase
      .from('quotes')
      .insert(row)
      .abortSignal(AbortSignal.timeout(DB_TIMEOUT_MS));
    if (error) throw new Error(error.message || 'insert failed');
  } catch (err) {
    console.error('Quote not saved:', row.quote_number, err.message);
  }
}

function getMailer() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return null;
  const port = Number(process.env.SMTP_PORT) || 465;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.purelymail.com',
    port,
    secure: port === 465,
    requireTLS: true,
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
  });
}

async function sendEmail(mailer, message) {
  try {
    await mailer.sendMail({
      // Send from the mailbox that signs in, so replies and checks line up.
      from: { name: 'ArcEdge Construction', address: process.env.SMTP_USER },
      ...message,
    });
    return true;
  } catch (err) {
    console.error('Email failed:', message.subject, err.message);
    return false;
  }
}

// Date plus random suffix, so simultaneous requests cannot share a number.
function createQuoteNumber() {
  const alphabet = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
  const day = new Date(Date.now() + 2 * HOUR_MS).toISOString().slice(2, 10).replaceAll('-', '');
  let suffix = '';
  for (let i = 0; i < 5; i++) suffix += alphabet[randomInt(alphabet.length)];
  return 'AEC-' + day + '-' + suffix;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function readText(body, field, { multiline = false } = {}) {
  const raw = body[field];
  if (typeof raw !== 'string') return '';
  // Single-line fields end up in email subjects, so control characters go.
  return multiline ? raw.trim() : raw.replace(/\p{Cc}+/gu, ' ').trim();
}

function parseQuote(body) {
  const quote = {
    name: readText(body, 'name'),
    email: readText(body, 'email').toLowerCase(),
    phone: readText(body, 'phone'),
    address: readText(body, 'address'),
    requirements: readText(body, 'requirements', { multiline: true }),
    expectedCompletion: readText(body, 'expectedCompletion'),
    budget: readText(body, 'budget'),
    buildType: Array.isArray(body.buildType)
      ? [...new Set(body.buildType)].filter((t) => typeof t === 'string' && Object.hasOwn(BUILD_TYPES, t))
      : [],
  };

  if (!quote.name || !quote.email || !quote.phone || !quote.requirements) {
    return { error: 'Please fill in your name, email, contact number and requirements.' };
  }
  for (const [field, max] of Object.entries(LIMITS)) {
    if (quote[field].length > max) return { error: 'One of the fields is too long. Please shorten it and try again.' };
  }
  // One plain address only: no lists, display names or whitespace.
  if (!/^[^\s@,;:<>()"[\]\\]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(quote.email)) {
    return { error: 'Please enter a valid email address.' };
  }
  if (!/^[+\d][\d\s()./-]{6,}$/.test(quote.phone)) {
    return { error: 'Please enter a valid contact number.' };
  }
  // The name is repeated in the confirmation email, so it must not carry a link.
  if (/https?:|www\.|\/\/|[<>@]|\.[a-z]{2,}/i.test(quote.name)) {
    return { error: 'Please enter your name without links or symbols.' };
  }
  return { quote };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body;
  try {
    // Vercel's req.body getter throws when the JSON is malformed.
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  } catch {
    body = null;
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ error: 'Invalid request' });
  }

  // Hidden field that people never see. Look successful so bots do not adapt.
  if (body.website) {
    return res.status(200).json({ success: true, quoteNumber: createQuoteNumber() });
  }

  const { quote, error } = parseQuote(body);
  if (error) return res.status(400).json({ error });

  const ip = String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim();
  const supabase = getSupabase();
  if (
    overMemoryLimit('ip:' + ip, MAX_PER_IP_PER_HOUR) ||
    overMemoryLimit('email:' + quote.email, MAX_PER_EMAIL_PER_HOUR) ||
    (await overDatabaseLimit(supabase, quote.email))
  ) {
    return res.status(429).json({ error: 'Too many requests. Please try again later or call us on ' + PHONE_DISPLAY + '.' });
  }

  const mailer = getMailer();
  if (!mailer) {
    console.error('SMTP_USER or SMTP_PASS is not set');
    return res.status(500).json({ error: SEND_FAILED });
  }
  const quoteNumber = createQuoteNumber();

  const delivered = await sendEmail(mailer, {
    to: [QUOTE_INBOX],
    subject: 'Quote Request ' + quoteNumber + ' - ' + quote.name,
    html: internalEmail(quote, quoteNumber),
    replyTo: quote.email,
  });

  const confirmationSent = delivered && await sendEmail(mailer, {
    to: [quote.email],
    replyTo: QUOTE_INBOX,
    subject: 'Quote Request Received - ' + quoteNumber + ' | ArcEdge Construction',
    html: customerEmail(quote, quoteNumber),
  });

  await saveQuote(supabase, {
    quote_number: quoteNumber,
    name: quote.name,
    email: quote.email,
    phone: quote.phone,
    address: quote.address || 'Not specified',
    requirements: quote.requirements,
    expected_completion: quote.expectedCompletion || 'Flexible',
    budget: quote.budget || 'To be discussed',
    build_type: quote.buildType,
    status: delivered ? 'emailed' : 'email_failed',
    created_at: new Date().toISOString(),
  });

  if (!delivered) return res.status(502).json({ error: SEND_FAILED });
  return res.status(200).json({ success: true, quoteNumber, confirmationSent });
}

// Table layout and inline styles keep these readable in Outlook.
function emailLayout(headerHtml, bodyHtml, footerHtml) {
  return '<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="margin:0;padding:0;background-color:#f4f4f4;font-family:Segoe UI,Arial,sans-serif">'
    + '<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f4;padding:20px"><tr><td align="center">'
    + '<table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:8px;border:1px solid #e0e0e0">'
    + '<tr><td style="background-color:#ff6b2b;padding:24px;text-align:center;border-radius:8px 8px 0 0">' + headerHtml + '</td></tr>'
    + '<tr><td style="padding:24px">' + bodyHtml + '</td></tr>'
    + '<tr><td style="padding:16px 24px;border-top:1px solid #e0e0e0;text-align:center">' + footerHtml + '</td></tr>'
    + '</table></td></tr></table></body></html>';
}

function internalEmail(quote, quoteNumber) {
  const date = new Date().toLocaleString('en-ZA', {
    year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Johannesburg',
  });
  const rows = [
    ['Client Name', quote.name],
    ['Email', quote.email],
    ['Phone', quote.phone],
    ['Address / Area', quote.address || 'Not specified'],
    ['Build Type', quote.buildType.map((t) => BUILD_TYPES[t]).join(', ') || 'Not specified'],
    ['Requirements', quote.requirements],
    ['Expected Completion', quote.expectedCompletion || 'Flexible'],
    ['Budget', quote.budget || 'To be discussed'],
  ];
  return emailLayout(
    '<h1 style="margin:0;color:#ffffff;font-size:22px">New Quote Request</h1><p style="margin:8px 0 0;color:#ffffff;font-size:14px">' + quoteNumber + ' | ' + date + '</p>',
    '<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">' + rows.map(([label, value]) => makeRow(label, value)).join('') + '</table>',
    '<p style="margin:0;color:#999;font-size:12px">ArcEdge Construction Quote System</p>',
  );
}

function customerEmail(quote, quoteNumber) {
  return emailLayout(
    '<h1 style="margin:0;color:#ffffff;font-size:22px">Thank You, ' + escapeHtml(quote.name) + '!</h1><p style="margin:8px 0 0;color:#ffffff;font-size:14px">Your quote request has been received.</p>',
    '<table width="100%" cellpadding="0" cellspacing="0"><tr><td style="background-color:#f8f8f8;border:1px solid #e0e0e0;border-radius:6px;padding:16px;text-align:center"><p style="margin:0 0 4px;color:#888;font-size:12px;text-transform:uppercase;letter-spacing:1px">Quote Reference</p><p style="margin:0;color:#ff6b2b;font-size:24px;font-weight:bold">' + quoteNumber + '</p></td></tr></table>'
    + '<p style="color:#333;font-size:14px;line-height:1.8;margin:20px 0">Thank you for contacting ArcEdge Construction. We will get back to you within <strong style="color:#ff6b2b">8 business hours</strong>.</p>'
    + '<p style="color:#333;font-size:14px;line-height:1.8;margin:0 0 16px"><strong>What happens next:</strong></p>'
    + '<ul style="color:#333;font-size:14px;line-height:2;padding-left:20px;margin:0 0 16px"><li>Our team will review your requirements</li><li>A detailed quotation will be prepared</li><li>We will contact you within 8 business hours</li></ul>'
    + '<p style="margin:16px 0;padding:12px;background-color:#fff3ed;border-left:3px solid #ff6b2b;font-size:13px;color:#666"><strong>Please note:</strong> During peak periods, response times may be slightly longer. Rest assured, every request is attended to.</p>',
    '<p style="margin:0 0 8px;color:#888;font-size:13px">Need urgent assistance?</p><p style="margin:0"><a href="tel:+27829660061" style="color:#ff6b2b;font-weight:600;text-decoration:none">' + PHONE_DISPLAY + '</a> | <a href="https://wa.me/27829660061" style="color:#25d366;font-weight:600;text-decoration:none">WhatsApp</a></p><p style="margin:12px 0 0;color:#aaa;font-size:11px">ArcEdge Construction | Benoni, Gauteng | www.arcedgeconstruction.co.za</p>',
  );
}

function makeRow(label, value) {
  return '<tr><td style="padding:10px 12px;border-bottom:1px solid #f0f0f0;color:#888;font-size:12px;text-transform:uppercase;letter-spacing:0.5px;width:160px;vertical-align:top">' + label + '</td><td style="padding:10px 12px;border-bottom:1px solid #f0f0f0;color:#222;font-size:14px">' + escapeHtml(value).replace(/\r?\n/g, '<br>') + '</td></tr>';
}
