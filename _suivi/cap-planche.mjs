import { chromium } from 'playwright';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
await p.goto('file:///home/claude/planche/index.html'); await p.waitForTimeout(1500);
await p.screenshot({ path: '/home/claude/planche/cap.jpg', fullPage: true, quality: 70, type: 'jpeg' });
await b.close();
