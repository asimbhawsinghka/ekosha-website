// Checks the site's analytics in a real browser, on the real built pages.
// Pages are served as https://ekosha.co.in from a local build and every other request is blocked, so nothing is sent.
// Without its library, PostHog's snippet keeps the queued calls in `window.posthog`, which is what the checks read.
// Usage: npm run test:analytics   (exit 1 on any failure)
/* global window, document, navigator -- used inside the page */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { URL } from 'node:url';
import { chromium } from 'playwright';

const SITE = 'https://ekosha.co.in';
const TOKEN = '3f2b8c1e-1111-4222-8333-444455556666';
const DESKTOP = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36';
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' };

const dist = mkdtempSync(join(tmpdir(), 'ekosha-site-'));
const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ` ${detail}`}`);
  if (!ok) failures.push(name);
};

const build = spawnSync('npx', ['astro', 'build', '--outDir', dist], {
  env: { ...process.env, PUBLIC_POSTHOG_KEY: 'phc_local_check', POSTHOG_QUERY_API_KEY: '' },
  encoding: 'utf-8',
});
if (build.status !== 0) {
  console.error(build.stdout, build.stderr);
  process.exit(1);
}

const browser = await chromium.launch();

/** Opens [path] as a real visitor on the production host would see it. */
async function open(path, userAgent = DESKTOP) {
  const context = await browser.newContext({ userAgent, locale: 'en-IN', viewport: { width: 390, height: 800 } });
  await context.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }));
  await context.route('**/*', (route) => {
    const url = new URL(route.request().url());
    const wanted = join(dist, url.pathname.endsWith('/') ? `${url.pathname}index.html` : url.pathname);
    if (url.origin !== SITE || !existsSync(wanted)) return route.abort();
    return route.fulfill({ body: readFileSync(wanted), contentType: TYPES[extname(wanted)] ?? 'application/octet-stream' });
  });
  const page = await context.newPage();
  await page.goto(SITE + path, { waitUntil: 'load' });
  return page;
}

/** The queued calls to PostHog's [method], as argument lists. */
const calls = (page, method) =>
  page.evaluate((m) => Array.from(window.posthog).filter((c) => c[0] === m).map((c) => c.slice(1)), method);

try {
  for (const path of ['/', '/hi/']) {
    const page = await open(path);
    const known = await page.evaluate(() =>
      ['situations', 'blog', 'features', 'reminders', 'how-it-works', 'security', 'about', 'pricing', 'faq'].filter((id) =>
        document.getElementById(id)));
    const before = (await calls(page, 'capture')).filter(([name]) => name === 'section_viewed').length;
    check(`${path} reports no section before scrolling`, before === 0, `got ${before}`);
    for (const id of [...known, ...known]) {
      await page.evaluate((s) => document.getElementById(s).scrollIntoView({ block: 'center', behavior: 'instant' }), id);
      await page.waitForFunction(
        (s) => Array.from(window.posthog).some((c) => c[1] === 'section_viewed' && c[2].section === s), id, { timeout: 3000 },
      ).catch(() => {});
    }
    const seen = (await calls(page, 'capture')).filter(([name]) => name === 'section_viewed').map(([, p]) => p.section);
    check(`${path} reports every section exactly once`,
      known.length >= 8 && [...seen].sort().join() === [...known].sort().join(), `page ${known} / reported ${seen}`);
    const labels = Object.assign({}, ...(await calls(page, 'register')).map(([p]) => p));
    check(`${path} labels events`,
      labels.environment === 'production' && labels.surface === 'marketing-website' && labels.platform === 'web', JSON.stringify(labels));
    await page.context().close();
  }

  for (const [path, userAgent, cta] of [
    ['/invite/', DESKTOP, 'invite_continue_web'],
    ['/invite/', IPHONE, 'invite_ios_open_webapp'],
    ['/hi/invite/', DESKTOP, 'invite_continue_web'],
  ]) {
    const name = `${path} ${cta}`;
    const page = await open(`${path}?token=${TOKEN}&utm_source=email`, userAgent);
    const href = await page.getAttribute(`[data-cta="${cta}"]`, 'href');
    check(`${name} passes the invite code to the web app`, href === `https://app.ekosha.co.in/invite?token=${TOKEN}`, href);
    const play = await page.getAttribute('[data-cta="invite_play_store"]', 'href');
    check(`${name} keeps the code from the Play Store`, play.includes('referrer=utm_source') && !play.includes(TOKEN), play);

    // The filter PostHog runs on every event, given the shapes in which it sends addresses.
    const sent = await page.evaluate((code) => {
      const here = `https://ekosha.co.in/invite/?token=${code}&utm_source=email`;
      const config = window.posthog._i[0][1];
      return config.before_send({
        event: '$pageview',
        properties: { $current_url: here, $heatmap_data: { [here]: [{ x: 1 }] }, href: `https://app.ekosha.co.in/invite?token=${code}` },
        $set_once: { $initial_current_url: here },
      });
    }, TOKEN);
    check(`${name} never sends the code to PostHog`, !JSON.stringify(sent).includes(TOKEN), JSON.stringify(sent));
    check(`${name} keeps the campaign`, sent.properties.$current_url.includes('utm_source=email') && sent.event === '$pageview');
    await page.context().close();
  }

  const plain = await open('/invite/');
  check('/invite/ without a code links to the plain web app',
    (await plain.getAttribute('[data-cta="invite_continue_web"]', 'href')) === 'https://app.ekosha.co.in');
} finally {
  await browser.close();
  rmSync(dist, { recursive: true, force: true });
}
if (failures.length > 0) {
  console.error(`\n${failures.length} analytics check(s) failed.`);
  process.exit(1);
}
console.log('\nanalytics: OK');
