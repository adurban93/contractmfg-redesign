// Visual QA: screenshot all pages at desktop + mobile, capture console errors.
const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

const BASE = 'http://127.0.0.1:8811';
const OUT = '/opt/data/projects/contractmfg-redesign/shots';
const PAGES = ['index.html','about.html','the-alliance.html','the-journey.html','programs.html','for-brands.html','join-us.html','industries.html','contact.html'];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
  const report = [];
  for (const vp of [{ name: 'desktop', width: 1440, height: 900 }, { name: 'mobile', width: 390, height: 844 }]) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    for (const p of PAGES) {
      const file = path.join('/opt/data/projects/contractmfg-redesign/site', p);
      if (!fs.existsSync(file)) { report.push(`MISSING FILE: ${p}`); continue; }
      const page = await ctx.newPage();
      const errors = [];
      page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
      page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));
      try {
        await page.goto(`${BASE}/${p}`, { waitUntil: 'networkidle', timeout: 30000 });
      } catch (e) {
        try { await page.goto(`${BASE}/${p}`, { waitUntil: 'load', timeout: 20000 }); } catch (e2) { report.push(`NAV FAIL ${p}: ${e2.message}`); }
      }
      await page.waitForTimeout(900);
      // Force reveal animations complete
      await page.evaluate(() => document.querySelectorAll('.reveal').forEach(el => el.classList.add('in')));
      await page.waitForTimeout(200);
      await page.screenshot({ path: path.join(OUT, `${p.replace('.html','')}-${vp.name}.png`), fullPage: true });
      // horizontal overflow check
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      report.push(`${p} [${vp.name}] consoleErrors=${errors.length} hOverflow=${overflow}px ${errors.slice(0,3).join(' | ')}`);
      await page.close();
    }
    await ctx.close();
  }
  await browser.close();
  fs.writeFileSync(path.join(OUT, 'report.txt'), report.join('\n'));
  console.log(report.join('\n'));
})();
