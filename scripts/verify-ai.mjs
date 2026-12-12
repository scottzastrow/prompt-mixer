// Run explicitly on the app host. Sends up to two billable requests through Prompt Mixer.
// The application handles authentication, rate limiting and normal prompt logging.
import { setTimeout as delay } from 'node:timers/promises';

const base = `http://127.0.0.1:${Number(process.env.PORT || 8081)}`;

async function waitForService() {
  for (let attempt = 0; attempt < 20; attempt++) {
    try {
      const res = await fetch(`${base}/health`, { signal: AbortSignal.timeout(1000), redirect: 'error' });
      if (res.ok && (await res.json()).status === 'ok') return;
    } catch {
      // systemctl may return before Node starts listening. Only retry the free health check.
    }
    await delay(500);
  }
  throw new Error(`Prompt Mixer did not become ready on ${base}`);
}

async function check(route, payload, expected) {
  const res = await fetch(`${base}/api/${route}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, locale: 'en' }),
    signal: AbortSignal.timeout(65000),
    redirect: 'error',
  });
  const data = await res.json().catch(() => null);
  if (res.status !== 200 || typeof data?.response !== 'string' || data.response.trim() !== expected) {
    const reason = data?.errorCode || 'unexpected answer';
    throw new Error(`${route} returned HTTP ${res.status} (${reason})`);
  }
  console.log(`PASS ${route} returned HTTP 200 and answered ${expected}`);
  return data.response;
}

try {
  await waitForService();
  const originalPrompt = 'What is 17 plus 25? Reply with just the digits, no punctuation.';
  const originalResponse = await check('generate', { prompt: originalPrompt }, '42');
  await check('follow-up', {
    originalPrompt, originalResponse, history: [],
    nextPrompt: 'Double your previous answer. Reply with just the digits, no punctuation.',
  }, '84');
} catch (error) {
  console.error(`FAIL ${error.message}`);
  process.exitCode = 1;
}
