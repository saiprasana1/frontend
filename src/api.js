const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

/* ---------------------- TELEMETRY INGEST ---------------------- */

export async function ingest(item) {
  const res = await fetch(`${BASE}/ingest`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item)
  });
  return res.json();
}

export async function generateMock() {
  const res = await fetch(`${BASE}/mock/generate`, { method: 'POST' });
  return res.json();
}

/* ---------------------- SERVICES ---------------------- */

export async function listServices() {
  const logs = await fetch(`${BASE}/logs?limit=1`)
    .then(r => r.json())
    .catch(() => ({ logs: [] }));

  const services = new Set();
  (logs.logs || []).forEach(l => services.add(l.service));

  // Ensure demo services always appear
  ['payments', 'checkout', 'users'].forEach(s => services.add(s));

  return Array.from(services);
}

/* ---------------------- METRICS ---------------------- */

export async function getMetrics(service, metric, from, to, resolutionMs = 60000) {
  const params = new URLSearchParams({
    service,
    metric,
    resolutionMs: String(resolutionMs)
  });
  if (from) params.set('from', from);
  if (to) params.set('to', to);

  const res = await fetch(`${BASE}/metrics?${params.toString()}`);
  return res.json();
}

/* ---------------------- LOGS ---------------------- */

export async function getLogs({ service, level, q, from, to, limit = 200, offset = 0 }) {
  const params = new URLSearchParams();

  if (service) params.set('service', service);
  if (level) params.set('level', level);
  if (q) params.set('q', q);
  if (from) params.set('from', from);
  if (to) params.set('to', to);

  params.set('limit', String(limit));
  params.set('offset', String(offset));

  const res = await fetch(`${BASE}/logs?${params.toString()}`);
  return res.json();
}

/* ---------------------- ALERTS ---------------------- */

export async function getAlerts() {
  const res = await fetch(`${BASE}/alerts`);
  return res.json();
}

export async function ackAlert(id) {
  const res = await fetch(`${BASE}/alerts/ack`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id })
  });
  return res.json();
}

/* ---------------------- ALERT RULES ---------------------- */

export async function getRules() {
  const res = await fetch(`${BASE}/rules`);
  return res.json();
}

export async function createRule(data) {
  const res = await fetch(`${BASE}/rules`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function deleteRule(id) {
  const res = await fetch(`${BASE}/rules/${id}`, {
    method: 'DELETE'
  });
  return res.json();
}
